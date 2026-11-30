'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('arcade/truth-trap-proto/index.html', 'utf8');
const experienceCss = fs.readFileSync('arcade/truth-trap-proto/experience.css', 'utf8');
assert.ok(!/\.tt-game-header\s*>\s*\.tt-header-centre\s*\{\s*display:\s*none/.test(experienceCss),
  'Mobile must retain the game title in the header.');
// The prototype keeps a dark game header in both themes. Its shared return
// control must set readable dark-header colours even in light mode.
const headerCss = experienceCss.match(/\n#arcade-game-return-root \.arcade-game-chrome-game-return\s*\{([^}]+)\}/)?.[1] || '';
for (const token of [
  '--game-chrome-control-muted',
  '--game-chrome-control-strong',
  '--game-chrome-return-hover-surface'
]) {
  assert.ok(headerCss.includes(token + ':'), 'Dark game header must set ' + token);
}
assert.match(html, /\.\.\/shared\/arcade-game-chrome\.css/,
  'Return button must continue using the shared Arcade control styling.');
// The first paint must not display a temporary face and then swap.
for (const name of ["dm-sans-latin-standard-normal.woff2","dm-sans-latin-ext-standard-normal.woff2","dm-sans-latin-standard-italic.woff2","dm-sans-latin-ext-standard-italic.woff2"]) {
  const path = 'assets/fonts/dm-sans/' + name;
  assert.equal(fs.readFileSync(path).subarray(0, 4).toString(), 'wOF2',
    'The local DM Sans asset must be a real WOFF2 file: ' + name);
  assert.ok(html.includes('../../' + path), 'Declare the local font face: ' + name);
}
assert.ok(html.includes('<link rel="preload" href="../../assets/fonts/dm-sans/dm-sans-latin-standard-normal.woff2" as="font" type="font/woff2" crossorigin>'),
  'Preload the Latin upright font before the first paint.');
assert.equal((html.match(/font-display: optional/g) || []).length, 4,
  'All four local font faces must prohibit late swapping.');
assert.ok(!html.includes('fonts.googleapis.com/css2?family=DM+Sans'),
  'Do not load a duplicate Google Fonts stylesheet for the prototype.');
assert.ok(html.includes('--game-chrome-font: "Atlas DM Sans"'),
  'Shared Arcade chrome must use the same local font in this prototype.');
const modalThemeIndex = html.indexOf('shared/atlas-modal-theme.css');
const sessionPanelIndex = html.indexOf('shared/atlas-session-panel.css');
assert.ok(modalThemeIndex >= 0 && sessionPanelIndex > modalThemeIndex,
  'Truth Trap must load the shared modal theme before the Students panel styles (mobile and desktop).');
const script = Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g)).at(-1)[1];
const gameChromeConfig = html.match(/ArcadeGameChrome\.mountGame\(\{([\s\S]*?)\}\);/);
assert.ok(gameChromeConfig, 'Prototype must mount the shared in-game chrome.');
assert.match(gameChromeConfig[1], /appearance: true/,
  'Day/night control remains available inside the game.');
assert.doesNotMatch(gameChromeConfig[1], /session:\s*true/,
  'Session changes belong on the cover, not the in-game header.');
assert.match(html, /ArcadeGameChrome\.mountLanding\(\{ root: '#opening' \}\)/,
  'The cover must retain the shared Students control.');


const canonicalHtml = fs.readFileSync('arcade/truth-trap/index.html', 'utf8');
const canonicalStart = canonicalHtml.indexOf('const CASES = [');
const canonicalEnd = canonicalHtml.indexOf('];', canonicalStart) + 2;
assert.ok(canonicalStart >= 0 && canonicalEnd > canonicalStart, 'Original case bank must exist.');
const canonicalCases = vm.runInNewContext('(' + canonicalHtml.slice(
  canonicalStart + 'const CASES = '.length, canonicalEnd
) + ')');
assert.equal(canonicalCases.length, 20, 'The original bank contains exactly 20 cases.');
assert.equal(canonicalCases.filter(record => record.wildcard).length, 1, 'The original has one all-true wildcard.');


function node() {
  const children = new Map();
  const events = new Map();
  return {
    hidden: false, disabled: false, style: {}, dataset: {}, textContent: '',
    classList: { add() {}, remove() {}, toggle() {} },
    querySelector(key) {
      if (!children.has(key)) children.set(key, node());
      return children.get(key);
    },
    addEventListener(key, handler) { events.set(key, handler); },
    click() { events.get('click')?.(); },
    setAttribute() {}, append() {}, replaceChildren() {}, focus() {}, scrollIntoView() {}
  };
}

async function boot(query, isOwner = true) {
  const root = node();
  const exhibits = ['A', 'B', 'C'].map(choice => Object.assign(node(), { dataset: { choice } }));
  const factCards = [node(), node(), node()];
  const document = {
    documentElement: node(),
    getElementById: id => root.querySelector('#' + id),
    querySelector: key => root.querySelector(key),
    querySelectorAll: key => key === '.tt-exhibit' ? exhibits : factCards,
    createElement: node, addEventListener() {}
  };
  const workspace = document.getElementById('owner-workspace');
  const cover = document.getElementById('opening');
  workspace.hidden = true;
  let resolveUser;
  const user = new Promise(resolve => { resolveUser = resolve; });
  const window = {
    location: new URL('https://atlas.example/arcade/truth-trap-proto/' + query),
    history: { state: null, replaceState(_, __, url) { window.location = new URL(url); } },
    AtlasCloud: { getUser: () => user },
    addEventListener() {}, setTimeout(callback) { callback(); }
  };
  vm.runInNewContext(script, { document, window, URL, URLSearchParams });
  assert.equal(workspace.hidden, true, 'Deep links must not expose the workspace before verification.');
  resolveUser({ id: 'user', email: isOwner ? 'savvy989@gmail.com' : 'other@example.com' });
  await new Promise(resolve => setImmediate(resolve));
  return { document, window, exhibits, factCards, workspace, cover };
}

(async () => {
  const direct = await boot('?case=4&keep=yes#test');
  assert.equal(direct.workspace.hidden, false);
  assert.equal(direct.cover.hidden, true);
  assert.equal(direct.document.querySelector('.tt-case-heading h1').textContent, 'Reality Needs Better Writing');
  assert.equal(direct.document.getElementById('tt-header-position').textContent, 'Case 4 of 20');
  assert.equal(direct.document.getElementById('tt-header-position').dataset.short, '4 / 20');
  direct.exhibits[0].click();
  direct.document.getElementById('tt-accuse').click();
  direct.document.getElementById('tt-next-case').click();
  assert.equal(direct.window.location.searchParams.get('case'), '5');
  assert.equal(direct.document.getElementById('tt-header-position').textContent, 'Case 5 of 20');
  assert.equal(direct.document.getElementById('tt-header-position').dataset.short, '5 / 20');
  assert.equal(direct.window.location.searchParams.get('keep'), 'yes');
  assert.equal(direct.window.location.hash, '#test');

  const headings = new Set();
  for (let i = 1; i <= 20; i++) {
    const game = await boot('?case=' + i);
    assert.equal(game.workspace.hidden, false);
    assert.equal(game.document.getElementById('tt-header-position').dataset.short, i + ' / 20');
    const number = game.document.querySelector('.tt-case-number').textContent;
    assert.match(number, new RegExp('^Case ' + String(i).padStart(2, '0') + ' /'));
    assert.equal(number.includes('Review draft'), false);
    const original = canonicalCases[i - 1];
    for (const card of game.factCards) {
      const links = card.querySelector('.tt-fact-sources');
      assert.notEqual(links.textContent, 'Source review pending',
        'Internal source-review placeholders must never appear to players.');
    }

    const heading = game.document.querySelector('.tt-case-heading h1').textContent;
    assert.equal(heading, original.title, 'The original case order and titles must remain unchanged.');
    assert.ok(!headings.has(heading), 'Case headings must be unique.');
    headings.add(heading);
    assert.equal(game.document.querySelector('.tt-discuss p:last-child').textContent, original.discussion,
      'Original discussion text must be preserved.');
    for (const [index, letter] of ['A', 'B', 'C'].entries()) {
      assert.equal(game.exhibits[index].querySelector('.tt-exhibit-claim').textContent, original[letter].text,
        'Original claims must be preserved exactly, in their original A/B/C positions.');
      const expectedInfo = original[letter].info
        .replace(/^<strong>[^<]*<\/strong>\s*/, '')
        .replace(/<[^>]+>/g, '');
      assert.equal(game.factCards[index].querySelector('p').textContent, expectedInfo,
        'Original factual explanations must be preserved apart from markup and redundant verdict labels.');
      const expectedVerdict = original.wildcard || letter !== original.lie ? 'True' : 'The Lie';
      assert.equal(game.factCards[index].querySelector('.tt-fact-heading').textContent,
        letter + ' / ' + expectedVerdict, 'Original lie positions and wildcard semantics must be preserved.');
    }
    const lies = game.factCards.filter(card => card.querySelector('.tt-fact-heading').textContent.endsWith('The Lie'));
    assert.equal(lies.length, original.wildcard ? 0 : 1,
      'Only the original wildcard may have zero lies.');
    const pick = original.wildcard ? 'A' : original.lie;
    game.exhibits.find(exhibit => exhibit.dataset.choice === pick).click();
    game.document.getElementById('tt-accuse').click();
    assert.equal(game.document.getElementById('tt-result-title').textContent,
      original.wildcard ? 'Plot twist. All three were true.' : 'Case cracked. You found the lie.');
    game.document.getElementById('tt-next-case').click();
    assert.equal(game.window.location.searchParams.get('case'), String(i === 20 ? 1 : i + 1));
  }

  const venus = await boot('?case=1');
  assert.match(venus.exhibits[0].querySelector('.tt-art-image').style.backgroundImage, /case-06-a-earth-from-moon\.webp/,
    'Venus artwork must follow its original case.');
  const humans = await boot('?case=9');
  assert.match(humans.exhibits[2].querySelector('.tt-art-image').style.backgroundImage, /case-11-c-bone\.webp/,
    'The bone illustration belongs with the original human-body case.');
  const natureWildcard = await boot('?case=7');
  assert.equal(natureWildcard.exhibits[2].querySelector('.tt-art-placeholder').hidden, true,
    'The original octopus illustration must follow its all-true claim.');
  const animals = await boot('?case=11');
  assert.match(animals.exhibits[1].querySelector('.tt-art-image').style.backgroundImage, /case-11-b-tawny-owl\.webp/,
    'The owl illustration belongs with the original bird-sleep claim.');
  assert.equal(animals.exhibits[1].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated owl exhibit must not show a placeholder.');
  assert.match(animals.exhibits[2].querySelector('.tt-art-image').style.backgroundImage, /case-11-c-goldfish\.webp/,
    'The goldfish illustration belongs with the original memory claim.');
  assert.equal(animals.exhibits[2].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated goldfish exhibit must not show a placeholder.');
  const past = await boot('?case=12');
  assert.match(past.exhibits[0].querySelector('.tt-art-image').style.backgroundImage, /case-12-a-great-wall\.webp/,
    'The Great Wall illustration belongs with the original Moon visibility claim.');
  assert.equal(past.exhibits[0].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated Great Wall exhibit must not show a placeholder.');
  assert.match(past.exhibits[1].querySelector('.tt-art-image').style.backgroundImage, /case-12-b-woolly-mammoth\.webp\?v=2/,
    'The mammoth illustration belongs with the original timeline claim.');
  assert.equal(past.exhibits[1].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated mammoth exhibit must not show a placeholder.');
  assert.equal(past.exhibits[1].querySelector('.tt-art-image').style.backgroundPosition, 'center top',
    'The mammoth artwork must retain the top of its head in the exhibit crop.');
  assert.match(past.exhibits[2].querySelector('.tt-art-image').style.backgroundImage, /case-12-c-tomato-tonic\.webp\?v=2/,
    'The merchant illustration belongs with the original ketchup medicine claim.');
  assert.equal(past.exhibits[2].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated merchant exhibit must not show a placeholder.');
  const science = await boot('?case=13');
  assert.match(science.exhibits[0].querySelector('.tt-art-image').style.backgroundImage, /case-13-a-whales\.webp/,
    'The whale illustration belongs with the original sound travel claim.');
  assert.equal(science.exhibits[0].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated whale exhibit must not show a placeholder.');
  assert.match(science.exhibits[1].querySelector('.tt-art-image').style.backgroundImage, /case-13-b-metal-crystal\.webp/,
    'The metal crystal illustration belongs with the original liquid metal claim.');
  assert.equal(science.exhibits[1].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated metal crystal exhibit must not show a placeholder.');
  assert.match(science.exhibits[2].querySelector('.tt-art-image').style.backgroundImage, /case-13-c-frozen-beaker\.webp/,
    'The frozen beaker illustration belongs with the original freezing water claim.');
  assert.equal(science.exhibits[2].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated frozen beaker exhibit must not show a placeholder.');
  const plants = await boot('?case=14');
  assert.match(plants.exhibits[0].querySelector('.tt-art-image').style.backgroundImage, /case-14-a-forest-network\.webp/,
    'The forest network illustration belongs with the original fungal network claim.');
  assert.equal(plants.exhibits[0].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated forest network exhibit must not show a placeholder.');
  assert.match(plants.exhibits[1].querySelector('.tt-art-image').style.backgroundImage, /case-14-b-venus-flytrap\.webp/,
    'The Venus flytrap illustration belongs with the original plant counting claim.');
  assert.equal(plants.exhibits[1].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated Venus flytrap exhibit must not show a placeholder.');
  assert.match(plants.exhibits[2].querySelector('.tt-art-image').style.backgroundImage, /case-14-c-bamboo-shoot\.webp/,
    'The bamboo shoot illustration belongs with the original bamboo flowering claim.');
  assert.equal(plants.exhibits[2].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated bamboo shoot exhibit must not show a placeholder.');
  const cold = await boot('?case=16');
  assert.match(cold.exhibits[0].querySelector('.tt-art-image').style.backgroundImage, /case-16-a-spacewalk\.webp/,
    'The spacewalk illustration belongs with the original cold welding claim.');
  assert.equal(cold.exhibits[0].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated spacewalk exhibit must not show a placeholder.');
  assert.match(cold.exhibits[1].querySelector('.tt-art-image').style.backgroundImage, /case-16-b-shattered-glass\.webp/,
    'The shattered glass illustration belongs with exhibit B.');
  assert.equal(cold.exhibits[1].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated glass exhibit must not show a placeholder.');
  assert.match(cold.exhibits[2].querySelector('.tt-art-image').style.backgroundImage, /case-16-c-ice\.webp/,
    'The ice illustration belongs with exhibit C.');
  assert.equal(cold.exhibits[2].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated ice exhibit must not show a placeholder.');
  const ancient = await boot('?case=17');
  assert.match(ancient.exhibits[0].querySelector('.tt-art-image').style.backgroundImage, /case-17-a-t-rex\.webp/,
    'The T. rex illustration belongs with exhibit A.');
  assert.equal(ancient.exhibits[0].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated T. rex exhibit must not show a placeholder.');
  assert.match(ancient.exhibits[1].querySelector('.tt-art-image').style.backgroundImage, /case-17-b-feathered-dinosaur\.webp/,
    'The feathered dinosaur illustration belongs with exhibit B.');
  assert.equal(ancient.exhibits[1].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated feathered dinosaur exhibit must not show a placeholder.');
  assert.match(ancient.exhibits[2].querySelector('.tt-art-image').style.backgroundImage, /case-17-c-meganeura\.webp/,
    'The prehistoric dragonfly illustration belongs with exhibit C.');
  assert.equal(ancient.exhibits[2].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated prehistoric dragonfly exhibit must not show a placeholder.');
  const senses = await boot('?case=19');
  assert.match(senses.exhibits[0].querySelector('.tt-art-image').style.backgroundImage, /case-19-a-rainy-window\.webp/,
    'The rainy-window portrait belongs with exhibit A.');
  assert.equal(senses.exhibits[0].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated vision exhibit must not show a placeholder.');
  assert.match(senses.exhibits[1].querySelector('.tt-art-image').style.backgroundImage, /case-19-b-underground-train\.webp/,
    'The underground train artwork belongs with exhibit B.');
  assert.equal(senses.exhibits[1].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated sound exhibit must not show a placeholder.');
  assert.match(senses.exhibits[2].querySelector('.tt-art-image').style.backgroundImage, /case-19-c-bakery-portrait\.webp/,
    'The bakery portrait belongs with exhibit C.');
  assert.equal(senses.exhibits[2].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated smell exhibit must not show a placeholder.');
  const finalAnimals = await boot('?case=20');
  assert.match(finalAnimals.exhibits[0].querySelector('.tt-art-image').style.backgroundImage, /case-20-a-crows\.webp/,
    'The crow illustration belongs with exhibit A.');
  assert.equal(finalAnimals.exhibits[0].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated crow exhibit must not show a placeholder.');
  assert.match(finalAnimals.exhibits[1].querySelector('.tt-art-image').style.backgroundImage, /case-20-b-horned-owl\.webp/,
    'The horned owl illustration belongs with exhibit B.');
  assert.equal(finalAnimals.exhibits[1].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated head-rotation exhibit must not show a placeholder.');
  assert.match(finalAnimals.exhibits[2].querySelector('.tt-art-image').style.backgroundImage, /case-20-c-pit-viper\.webp/,
    'The pit viper illustration belongs with exhibit C.');
  assert.equal(finalAnimals.exhibits[2].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated heat-sensing exhibit must not show a placeholder.');
  const unmatched = await boot('?case=15');
  assert.match(unmatched.exhibits[0].querySelector('.tt-art-image').style.backgroundImage, /case-15-a-frozen-frog\.webp/,
    'The frozen frog illustration belongs with the original nature case.');
  assert.equal(unmatched.exhibits[0].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated frozen frog exhibit must not show a placeholder.');
  assert.match(unmatched.exhibits[1].querySelector('.tt-art-image').style.backgroundImage, /case-15-b-emperor-penguin\.webp/,
    'The dedicated penguin illustration replaces the promotional crop.');
  assert.equal(unmatched.exhibits[1].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated penguin exhibit must not show a placeholder.');
  assert.match(unmatched.exhibits[2].querySelector('.tt-art-image').style.backgroundImage, /case-15-c-octopus\.webp/,
    'The octopus illustration belongs with the original arm-tasting claim.');
  assert.equal(unmatched.exhibits[2].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated octopus exhibit must not show a placeholder.');

  const citedCase = await boot('?case=2');
  assert.ok(citedCase.factCards[1].querySelector('.tt-fact-sources').textContent === '',
    'Cited exhibits should not contain source-review placeholder text.');
  const noCitationCase = await boot('?case=1');
  for (const card of noCitationCase.factCards) {
    assert.equal(card.querySelector('.tt-fact-sources').textContent, '',
      'Uncited exhibits should have an empty source area.');
  }

  const nonOwner = await boot('?case=4', false);
  assert.equal(nonOwner.workspace.hidden, true);
  assert.equal(nonOwner.document.getElementById('access-gate').hidden, false);

  for (const query of ['', '?case=21', '?case=999', '?case=4x', '?case=0']) {
    const normal = await boot(query);
    assert.equal(normal.cover.hidden, false);
    assert.equal(normal.workspace.hidden, true);
    assert.match(normal.document.querySelector('.tt-case-number').textContent, /Case 01/);
    normal.document.getElementById('btn-start').click();
    assert.equal(normal.workspace.hidden, false);
    assert.equal(normal.window.location.searchParams.get('case'), '1');
  }
  console.log('Truth Trap prototype: canonical 20-case order, exact wording, evidence, discussions, original lie positions and wildcard, navigation, artwork and owner gate verified.');
})().catch(error => { console.error(error); process.exitCode = 1; });
