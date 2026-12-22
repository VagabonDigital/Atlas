'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('arcade/truth-trap/index.html', 'utf8');
const experienceCss = fs.readFileSync('arcade/truth-trap/experience.css', 'utf8');
  
// Game-local artwork is organised under assets/; every active reference must resolve.
const artworkPaths = [...new Set([...(`${html}\n${experienceCss}`).matchAll(/\.\/(assets\/(?:exhibits|interface)\/[^"'?\s)]+\.(?:webp|png))/g)].map(match => match[1]))];
assert.equal(artworkPaths.length, 62, 'Preserve all approved exhibits, fallback and interface art');
for (const asset of artworkPaths) {
  assert.ok(fs.existsSync('arcade/truth-trap/' + asset), 'Missing active Truth Trap artwork: ' + asset);
}
assert.doesNotMatch(html + experienceCss, /\.\/(?:case-\d|legacy-exhibit-sprite|truth-trap-cover|evidence-table-study)/);

assert.ok(!/\.tt-game-header\s*>\s*\.tt-header-centre\s*\{\s*display:\s*none/.test(experienceCss),
  'Mobile must retain the game title in the header.');
// Align the verdict bar to the same desktop inset as the exhibit grid.
assert.match(experienceCss, /\.tt-exhibits \{[^}]*padding: clamp\(29px,3vw,47px\) var\(--tt-exhibit-inset\) 79px;/);
assert.match(experienceCss, /\.tt-flip-toolbar \{[^}]*margin-inline: var\(--tt-exhibit-inset\);/);
assert.match(experienceCss, /@media \(max-width: 680px\) \{\s*\.tt-flip-toolbar \{[^}]*margin-inline: 0;[^}]*\}[\s\S]*?\.tt-flip-message strong \{[^}]*font-size: clamp\(1\.15rem,4\.8vw,1\.35rem\);/);
// Mobile uses document-space artwork over a continuous opaque canvas.
assert.match(experienceCss, /@media \(max-width: 680px\), \(hover: none\) and \(pointer: coarse\) \{[\s\S]*?body \{ background-color: var\(--tt-mobile-canvas\); min-height: 100dvh; \}[\s\S]*?html \.tt-game, html:not\(\[data-theme="night"\]\) \.tt-game \{\s*min-height: 100dvh;\s*background: var\(--tt-mobile-canvas\);\s*\}[\s\S]*?\.tt-game::before,\s*\.tt-game::after \{\s*position: absolute;\s*inset: 0 0 auto;\s*height: 100vh;\s*height: 100lvh;\s*max-height: 100%;\s*\}/,
  'Mobile artwork must scroll with the document, backed by the same root, body and game canvas.');
assert.match(experienceCss, /\.tt-game::before \{\s*content: "";\s*position: fixed;/,
  'Desktop retains its fixed cinematic backdrop.');
assert.match(experienceCss, /html:not\(\[data-theme="night"\]\) \.tt-game::after \{\s*background:[^}]*var\(--tt-mobile-canvas\) 100%\);\s*\}/,
  'The daylight scene fades to the opaque page canvas.');
// Mobile face heights are content-driven, while desktop keeps stable card geometry.
assert.match(experienceCss, /@media \(max-width: 680px\) \{\s*\.tt-flip-toolbar \{[^}]*\}[\s\S]*?\.tt-game\[data-verdict="true"\] \.tt-exhibit\[data-face="back"\],\s*\.tt-game\[data-verdict="true"\] \.tt-exhibit-back\[data-open="false"\] \{\s*display: none;\s*\}/,
  'Mobile must remove the inactive card face from grid sizing.');
assert.match(experienceCss, /\.tt-game\[data-verdict="true"\] \.tt-exhibit\[data-face="back"\] \{\s*visibility: hidden;\s*pointer-events: none;\s*\}/,
  'Desktop must retain the front face geometry during inspection.');
// The game keeps a dark game header in both themes. Its shared return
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
  'Do not load a duplicate Google Fonts stylesheet for the game.');
assert.ok(html.includes('--game-chrome-font: "Atlas DM Sans"'),
  'Shared Arcade chrome must use the same local font in this prototype.');
const modalThemeIndex = html.indexOf('shared/atlas-modal-theme.css');
const sessionPanelIndex = html.indexOf('shared/atlas-session-panel.css');
assert.ok(modalThemeIndex >= 0 && sessionPanelIndex > modalThemeIndex,
  'Truth Trap must load the shared modal theme before the Students panel styles (mobile and desktop).');
assert.doesNotMatch(html, /flipExperiment|id="tt-results"|class="tt-fact-grid"/);
const script = Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g)).at(-1)[1];
const gameChromeConfig = html.match(/ArcadeGameChrome\.mountGame\(\{([\s\S]*?)\}\);/);
assert.ok(gameChromeConfig, 'Truth Trap must mount the shared in-game chrome.');
assert.match(gameChromeConfig[1], /appearance: true/,
  'Day/night control remains available inside the game.');
assert.doesNotMatch(gameChromeConfig[1], /session:\s*true/,
  'Session changes belong on the cover, not the in-game header.');
assert.match(html, /ArcadeGameChrome\.mountLanding\(\{ root: '#opening' \}\)/,
  'The cover must retain the shared Students control.');


const canonicalStart = html.indexOf('const ORIGINAL_CASES = [');
const canonicalEnd = html.indexOf('];', canonicalStart) + 1;
const canonicalCases = vm.runInNewContext('(' + html.slice(canonicalStart + 'const ORIGINAL_CASES = '.length, canonicalEnd) + ')');
assert.equal(canonicalCases.length, 20);
assert.equal(canonicalCases.filter(record => record.wildcard).length, 1);
assert.equal(JSON.stringify(canonicalCases.map(record => [record.title, record.lie, record.wildcard])),
  "[[\"Venus Makes No Sense\",\"A\",false],[\"History Is Bad at Timing\",\"B\",false],[\"Your Body Has Secrets\",\"B\",false],[\"Reality Needs Better Writing\",\"C\",false],[\"The Ocean Is Not Okay\",\"A\",false],[\"Your Brain Is Bluffing\",\"C\",false],[\"Nature Is Hiding Things\",null,true],[\"Earth Plays Dirty\",\"B\",false],[\"Humans Are Improvised\",\"A\",false],[\"The Universe Is Showing Off\",\"B\",false],[\"Animals Did Not Read the Rules\",\"C\",false],[\"The Past Was Unhinged\",\"A\",false],[\"Science Sounds Made Up\",\"A\",false],[\"Plants Are Not Innocent\",\"C\",false],[\"Nature Refuses to Behave\",\"B\",false],[\"Cold Changes the Rules\",\"C\",false],[\"Ancient Earth Was Chaos\",\"A\",false],[\"The Planet Has Problems\",\"B\",false],[\"Your Senses Edit Reality\",\"A\",false],[\"Animals Are Doing Too Much\",\"B\",false]]",
  'Preserve the permanent original case identities, verdicts and wildcard for learner continuity.');
const displayOrder = [15, 12, 1, 3, 5, 4, 10, 11, 8, 7, 2, 13, 14, 9, 16, 17, 6, 18, 20, 19];
assert.equal(new Set(displayOrder).size, 20);
const displayCases = displayOrder.map(originalNumber => canonicalCases[originalNumber - 1]);
assert.equal(canonicalCases[15].B.text, 'Glass has no regular crystal structure.');
assert.equal(canonicalCases[16].C.text, 'Ancient dragonfly-like insects had wingspans of around 70 centimetres.');
assert.doesNotMatch(html, /OWNER_EMAIL|verifyOwner|<small>PROTO<\/small>/);
assert.ok(!fs.existsSync('arcade/truth-trap-proto'), 'Retired prototype must not retain a separate folder');
for (const suffix of ['', '/', '/index', '/index.html']) {
  assert.ok(fs.readFileSync('_redirects','utf8').split('\n').includes(`/arcade/truth-trap-proto${suffix} /arcade/truth-trap/ 302`), 'Old prototype links must redirect to the official game');
}

assert.doesNotMatch(html, /id="tt-replay"|Investigate again/);
assert.match(html, /<dialog[^>]+id="tt-reset-dialog"/);

function node() {
  const children = new Map();
  const events = new Map();
  return {
    hidden: false, disabled: false, open: false, style: {}, dataset: {}, textContent: '', children: [],
    showModal() { this.open = true; }, close() { this.open = false; },
    classList: { add() {}, remove() {}, toggle() {} },
    querySelector(key) {
      if (!children.has(key)) children.set(key, node());
      return children.get(key);
    },
    addEventListener(key, handler) { events.set(key, handler); },
    click(event = { target: this }) { events.get('click')?.(event); },
    keydown(key, target = this) { events.get('keydown')?.({ target, key, preventDefault() {} }); },
    setAttribute() {}, removeAttribute() {}, append(...nodes) { this.children.push(...nodes); }, replaceChildren(...nodes) { this.children = nodes; }, focus() {}, scrollIntoView() {}
  };
}

async function boot(query, { states = {}, sessionId = 'learner-a' } = {}) {
  const root = node();
  const exhibits = ['A', 'B', 'C'].map(choice => Object.assign(node(), { dataset: { choice } }));
  const backs = ['A', 'B', 'C'].map(key => root.querySelector('#tt-back-' + key));
  const document = {
    documentElement: node(),
    getElementById: id => root.querySelector('#' + id),
    querySelector: key => root.querySelector(key),
    querySelectorAll: key => key === '.tt-exhibit' ? exhibits : backs,
    createElement: node, addEventListener() {}
  };
  const workspace = document.getElementById('tt-workspace');
  const cover = document.getElementById('opening');
  workspace.hidden = true;
  const finish = document.getElementById('tt-finish');
  finish.hidden = true;
  const events = new Map();
  const analytics = [];
  let activeSession = { id: sessionId };
  let writes = 0;
  const window = {
    location: new URL('https://atlas.example/arcade/truth-trap/' + query),
    history: { state: null, replaceState(_, __, url) { window.location = new URL(url); } },
    AtlasBridge: {
      readActiveSession: () => activeSession,
      readRegistry: () => ({ sessionStates: states }),
      upsertSessionState(id, registryId, state) {
        writes++;
        (states[id] ||= {})[registryId] = JSON.parse(JSON.stringify(state));
      },
      upsertItem() {}, touchRecentActivity() {}
    },
    AtlasAnalytics: { resourceOpen: () => analytics.push('open'), arcadeGameStart: () => analytics.push('start') },
    addEventListener(key, handler) { events.set(key, handler); },
    setTimeout(callback) { callback(); }
  };
  vm.runInNewContext(script, { document, window, URL, URLSearchParams });
  const changeLearner = id => {
    activeSession = { id };
    events.get('atlas:session-change')({ detail: { session: activeSession } });
  };
  return { document, window, exhibits, backs, workspace, cover, finish, states, analytics, changeLearner, getWrites: () => writes };
}

(async () => {
  const selection = await boot('?case=1');
  const action = selection.document.getElementById('tt-stage-action');
  const accusation = selection.document.getElementById('tt-accuse');
  const ready = () => action.dataset.ready;
  assert.equal(ready(), 'false');
  assert.equal(accusation.disabled, true);
  selection.exhibits[0].click();
  assert.equal(ready(), 'true');
  assert.equal(accusation.disabled, false);
  assert.equal(selection.document.getElementById('tt-flip-toolbar').hidden, true);
  assert.equal(accusation.querySelector('.tt-accuse-label').textContent, 'Accuse exhibit A');
  selection.exhibits[1].click();
  assert.equal(ready(), 'true');
  assert.equal(accusation.querySelector('.tt-accuse-label').textContent, 'Accuse exhibit B');
  selection.exhibits[1].click();
  assert.equal(ready(), 'false');
  assert.equal(accusation.disabled, true);
  selection.exhibits[2].click();
  accusation.click();
  assert.equal(ready(), 'false');
  assert.equal(accusation.hidden, true);
  assert.equal(selection.document.getElementById('tt-flip-toolbar').hidden, false);
  selection.document.getElementById('tt-flip-next').click();
  assert.equal(ready(), 'false');
  assert.equal(accusation.hidden, false);
  assert.equal(accusation.disabled, true);
  const pending = await boot('', { states: { 'learner-a': { 'arcade:truth-trap': { currentIndex: 2, cases: { '2': { playerAnswer: 'B', revealed: false, solved: false } } } } } });
  pending.document.getElementById('btn-start').click();
  assert.equal(pending.document.getElementById('tt-stage-action').dataset.ready, 'true');
  pending.changeLearner('learner-b');
  assert.equal(pending.document.getElementById('tt-stage-action').dataset.ready, 'false');

  const previewStates = { 'learner-a': { 'arcade:truth-trap': { currentIndex: 5, currentCaseId: '3', cases: { '3': { playerAnswer: 'C', revealed: true, solved: true } }, progress: { covered: 1, total: 20 } } } };
  const savedBeforePreview = JSON.stringify(previewStates);
  const previewGame = await boot('?case=6&preview=1', { states: previewStates });
  assert.equal(previewGame.document.querySelector('.tt-case-heading h1').textContent, 'Reality Needs Better Writing');
  assert.equal(previewGame.document.getElementById('tt-flip-toolbar').hidden, true);
  previewGame.changeLearner('learner-a');
  previewGame.changeLearner('learner-b');
  assert.equal(previewGame.window.location.searchParams.get('case'), '6');
  previewGame.exhibits[0].click();
  previewGame.document.getElementById('tt-accuse').click();
  previewGame.document.getElementById('tt-flip-next').click();
  assert.equal(previewGame.window.location.searchParams.get('case'), '7');
  assert.equal(previewGame.window.location.searchParams.get('preview'), '1');
  assert.equal(previewGame.getWrites(), 0);
  assert.equal(previewGame.analytics.length, 0);
  assert.equal(JSON.stringify(previewStates), savedBeforePreview);

  const hydration = await boot('?case=6', { states: previewStates });
  // Simulate a delayed cloud hydration restoring a different saved position.
  previewStates['learner-a']['arcade:truth-trap'].currentCaseId = '0';
  previewStates['learner-a']['arcade:truth-trap'].currentIndex = 2;
  hydration.changeLearner('learner-a');
  assert.equal(hydration.window.location.searchParams.get('case'), '6');
  assert.equal(hydration.document.querySelector('.tt-case-heading h1').textContent, 'Reality Needs Better Writing');
  hydration.changeLearner('learner-b');
  assert.equal(hydration.window.location.searchParams.get('case'), '1');

  const flip = await boot('?case=1&preview=1', { states: previewStates });
  const face = key => flip.document.getElementById('tt-back-' + key);
  const toolbar = flip.document.getElementById('tt-flip-toolbar');
  const discussButton = flip.document.getElementById('tt-flip-discuss');
  const discussionPanel = flip.document.getElementById('tt-flip-discussion');
  const discussionQuestion = flip.document.getElementById('tt-flip-discussion-question');
  assert.equal(toolbar.hidden, true);
  assert.equal(discussionPanel.hidden, true);
  discussButton.click();
  assert.equal(discussionPanel.hidden, true);
  assert.equal(face('A').hidden, true);
  assert.equal(flip.exhibits[0].querySelector('.tt-accusation-mark').hidden, true);
  flip.exhibits[0].click();
  assert.equal(face('A').hidden, true);
  flip.document.getElementById('tt-accuse').click();
  assert.equal(toolbar.hidden, false);
  assert.equal(discussionPanel.hidden, true);
  discussButton.click();
  assert.equal(discussionPanel.hidden, false);
  assert.equal(discussionQuestion.textContent, displayCases[0].discussion);
  const firstPrompt = discussionQuestion.textContent;
  assert.equal(flip.exhibits[0].disabled, false);
  discussButton.click();
  assert.equal(discussionPanel.hidden, true);
  discussButton.click();
  flip.document.getElementById('tt-flip-discussion-close').click();
  assert.equal(discussionPanel.hidden, true);
  discussButton.click();
  assert.equal(flip.exhibits[0].querySelector('.tt-accusation-mark').hidden, false);
  assert.equal(flip.exhibits[1].querySelector('.tt-accusation-mark').hidden, true);
  assert.equal(face('A').querySelector('.tt-accusation-mark').hidden, false);
  assert.equal(face('B').querySelector('.tt-accusation-mark').hidden, true);
  assert.equal(face('A').dataset.open, 'false');
  assert.equal(face('A').inert, true);
  assert.equal(flip.document.getElementById('tt-flip-verdict').textContent, 'Plot twist. The lie was B.');
  flip.exhibits[0].click();
  assert.equal(face('A').dataset.open, 'true');
  assert.equal(face('A').inert, false);
  assert.equal(face('A').querySelector('.tt-accusation-mark').hidden, false);
  assert.equal(flip.exhibits[0].inert, true);
  assert.equal(face('A').querySelector('.tt-back-explanation').textContent, displayCases[0].A.info.replace(/^<strong>[^<]*<\/strong>\s*/, '').replace(/<[^>]+>/g, ''));
  flip.exhibits[1].click();
  assert.equal(face('B').dataset.open, 'true');
  assert.equal(face('B').dataset.lie, 'true');
  assert.equal(face('A').dataset.open, 'true');
  // A link or keyboard activation on a link must not flip the evidence.
  const link = { closest: selector => selector === 'a' ? link : null };
  face('A').click({ target: link });
  face('A').keydown('Enter', link);
  assert.equal(face('A').dataset.open, 'true');
  face('A').click();
  assert.equal(face('A').dataset.open, 'false');
  assert.equal(flip.exhibits[0].inert, false);
  flip.exhibits[0].click();
  face('A').keydown(' ');
  assert.equal(face('A').dataset.open, 'false');
  flip.exhibits[0].click();
  face('A').keydown('Enter');
  assert.equal(face('A').dataset.open, 'false');
  assert.equal(face('B').dataset.open, 'true');
  assert.equal(discussionPanel.hidden, false);
  flip.document.getElementById('tt-flip-next').click();
  assert.equal(discussionPanel.hidden, true);
  assert.notEqual(discussionQuestion.textContent, firstPrompt);
  assert.equal(flip.window.location.searchParams.get('case'), '2');
  assert.equal(toolbar.hidden, true);
  assert.equal(flip.exhibits[0].querySelector('.tt-accusation-mark').hidden, true);
  assert.equal(face('A').querySelector('.tt-accusation-mark').hidden, true);
  assert.equal(face('B').hidden, true);
  assert.equal(face('B').dataset.open, 'false');
  assert.equal(flip.getWrites(), 0);
  assert.equal(flip.analytics.length, 0);
  // Normal signed-in gameplay now uses the same evidence interaction.
  const official = await boot('?case=1');
  official.exhibits[0].click();
  official.document.getElementById('tt-accuse').click();
  assert.equal(official.exhibits[0].disabled, false);
  assert.equal(official.document.getElementById('tt-flip-toolbar').hidden, false);
  assert.equal(official.document.getElementById('tt-flip-discussion').hidden, true);
  official.exhibits[0].click();
  official.document.getElementById('tt-flip-discuss').click();
  const writesBeforeInspect = official.getWrites();
  official.changeLearner('learner-a');
  assert.equal(official.backs[0].dataset.open, 'true');
  assert.equal(official.document.getElementById('tt-flip-discussion').hidden, false);
  assert.equal(official.getWrites(), writesBeforeInspect);
  assert.equal(official.states['learner-a']['arcade:truth-trap'].progress.covered, 1);
  official.changeLearner('learner-b');
  assert.equal(official.backs[0].dataset.open, 'false');
  assert.equal(official.document.getElementById('tt-flip-discussion').hidden, true);
  assert.equal(official.document.getElementById('tt-flip-toolbar').hidden, true);
  const correctFlip = await boot('?case=1&preview=1');
  correctFlip.exhibits[1].click();
  correctFlip.document.getElementById('tt-accuse').click();
  assert.equal(correctFlip.document.getElementById('tt-flip-verdict').textContent, 'Case cracked. The lie was B.');
  assert.equal(correctFlip.exhibits[1].querySelector('.tt-accusation-mark').hidden, false);
  assert.equal(correctFlip.document.getElementById('tt-back-B').dataset.lie, 'true');
  assert.equal(correctFlip.document.getElementById('tt-back-B').querySelector('.tt-accusation-mark').hidden, false);
  const wildFlip = await boot('?case=10&preview=1');
  wildFlip.exhibits[0].click();
  wildFlip.document.getElementById('tt-accuse').click();
  assert.equal(wildFlip.document.getElementById('tt-flip-verdict').textContent, 'Plot twist. All three were true.');
  assert.equal(wildFlip.document.getElementById('tt-back-A').dataset.lie, 'false');
  assert.equal(wildFlip.document.getElementById('tt-back-A').querySelector('.tt-accusation-mark').hidden, false);
  const fullFlip = await boot('?case=1&preview=1');
  for (let i = 0; i < 20; i++) {
    fullFlip.exhibits[0].click();
    fullFlip.document.getElementById('tt-accuse').click();
    fullFlip.document.getElementById('tt-flip-next').click();
  }
  assert.equal(fullFlip.finish.hidden, false);
  assert.equal(fullFlip.getWrites(), 0);

  const direct = await boot('?case=4&keep=yes#test');
  assert.equal(direct.workspace.hidden, false);
  assert.equal(direct.cover.hidden, true);
  assert.equal(direct.document.querySelector('.tt-case-heading h1').textContent, 'Your Body Has Secrets');
  assert.equal(direct.document.getElementById('tt-header-position').textContent, 'Case 4 of 20');
  assert.equal(direct.document.getElementById('tt-header-position').dataset.short, '4 / 20');
  direct.exhibits[0].click();
  direct.document.getElementById('tt-accuse').click();
  direct.document.getElementById('tt-flip-next').click();
  assert.equal(direct.window.location.searchParams.get('case'), '5');
  assert.equal(direct.document.getElementById('tt-header-position').textContent, 'Case 5 of 20');
  assert.equal(direct.document.getElementById('tt-header-position').dataset.short, '5 / 20');
  assert.equal(direct.window.location.searchParams.get('keep'), 'yes');
  assert.equal(direct.window.location.hash, '#test');

  const headings = new Set();
  const correctVerdicts = new Set();
  const incorrectVerdicts = new Set();
  let previousCorrect = null, previousIncorrect = null;
  for (let i = 1; i <= 20; i++) {
    const game = await boot('?case=' + i);
    assert.equal(game.workspace.hidden, false);
    assert.equal(game.document.getElementById('tt-header-position').dataset.short, i + ' / 20');
    const number = game.document.querySelector('.tt-case-number').textContent;
    assert.equal(number, 'Case ' + String(i).padStart(2, '0'));
    assert.equal(number.includes('Review draft'), false);
    const original = displayCases[i - 1];
    assert.equal(game.exhibits.every(exhibit => exhibit.querySelector('.tt-art-placeholder').hidden), true, 'Every exhibit has artwork.');
    for (const card of game.backs) {
      const links = card.querySelector('.tt-back-sources');
      assert.notEqual(links.textContent, 'Source review pending',
        'Internal source-review placeholders must never appear to players.');
      assert.ok(links.children.length > 0, 'Every exhibit must have a source.');
      for (const link of links.children) {
        assert.match(link.href, /^https:\/\//);
        assert.ok(link.textContent.trim(), 'Every source must have a label.');
        assert.equal(link.rel, 'noopener noreferrer');
        assert.equal(link.target, '_blank');
      }
    }

    const heading = game.document.querySelector('.tt-case-heading h1').textContent;
    assert.equal(heading, original.title, 'The curated display order must preserve the original investigations.');
    assert.ok(!headings.has(heading), 'Case headings must be unique.');
    headings.add(heading);
    assert.equal(game.document.getElementById('tt-flip-discussion-question').textContent, original.discussion,
      'Original discussion text must be preserved.');
    for (const [index, letter] of ['A', 'B', 'C'].entries()) {
      assert.equal(game.exhibits[index].querySelector('.tt-exhibit-claim').textContent, original[letter].text,
        'Original claims must be preserved exactly, in their original A/B/C positions.');
      const expectedInfo = original[letter].info
        .replace(/^<strong>[^<]*<\/strong>\s*/, '')
        .replace(/<[^>]+>/g, '');
      assert.equal(game.backs[index].querySelector('.tt-back-explanation').textContent, expectedInfo,
        'Original factual explanations must be preserved apart from markup and redundant verdict labels.');
      const expectedVerdict = original.wildcard || letter !== original.lie ? 'True' : 'The lie';
      assert.equal(game.backs[index].querySelector('.tt-back-title').textContent,
        expectedVerdict, 'Original lie positions and wildcard semantics must be preserved.');
    }
    const lies = game.backs.filter(card => card.querySelector('.tt-back-title').textContent === 'The lie');
    assert.equal(lies.length, original.wildcard ? 0 : 1,
      'Only the original wildcard may have zero lies.');
    const pick = original.wildcard ? 'A' : original.lie;
    game.exhibits.find(exhibit => exhibit.dataset.choice === pick).click();
    game.document.getElementById('tt-accuse').click();
    const verdict = game.document.getElementById('tt-flip-verdict').textContent;
    if (original.wildcard) {
      assert.equal(verdict, 'Plot twist. All three were true.');
    } else {
      const suffix = ' The lie was ' + original.lie + '.';
      assert.ok(verdict.endsWith(suffix), 'Correct verdict must explicitly identify the lie.');
      const correctPrefix = verdict.slice(0, -suffix.length);
      assert.notEqual(correctPrefix, previousCorrect, 'Adjacent cases should vary the correct response.');
      correctVerdicts.add(correctPrefix);
      previousCorrect = correctPrefix;
      const incorrectGame = await boot('?case=' + i);
      incorrectGame.exhibits.find(exhibit => exhibit.dataset.choice !== original.lie).click();
      incorrectGame.document.getElementById('tt-accuse').click();
      const incorrectVerdict = incorrectGame.document.getElementById('tt-flip-verdict').textContent;
      assert.ok(incorrectVerdict.endsWith(suffix), 'Incorrect verdict must explicitly identify the lie.');
      const incorrectPrefix = incorrectVerdict.slice(0, -suffix.length);
      assert.notEqual(incorrectPrefix, correctPrefix);
      assert.notEqual(incorrectPrefix, previousIncorrect, 'Adjacent cases should vary the incorrect response.');
      incorrectVerdicts.add(incorrectPrefix);
      previousIncorrect = incorrectPrefix;
      const restored = await boot('?case=' + i, { states: incorrectGame.states });
      assert.equal(restored.document.getElementById('tt-flip-verdict').textContent, incorrectVerdict,
        'The verdict must not change when a revealed case is reopened.');
      game.changeLearner('learner-a');
      assert.equal(game.document.getElementById('tt-flip-verdict').textContent, verdict,
        'A same-learner refresh must not change the verdict.');
    }
    game.document.getElementById('tt-flip-next').click();
    assert.equal(game.window.location.searchParams.get('case'), String(i === 20 ? 1 : i + 1));
  }

  assert.equal(correctVerdicts.size, 6);
  assert.equal(incorrectVerdicts.size, 6);

  const venus = await boot('?case=3');
  assert.match(venus.exhibits[0].querySelector('.tt-art-image').style.backgroundImage, /case-06-a-earth-from-moon\.webp/,
    'Venus artwork must follow its original case.');
  const humans = await boot('?case=14');
  assert.match(humans.exhibits[2].querySelector('.tt-art-image').style.backgroundImage, /case-11-c-bone\.webp/,
    'The bone illustration belongs with the original human-body case.');
  const natureWildcard = await boot('?case=10');
  assert.equal(natureWildcard.exhibits[2].querySelector('.tt-art-placeholder').hidden, true,
    'The original octopus illustration must follow its all-true claim.');
  const animals = await boot('?case=8');
  assert.match(animals.exhibits[1].querySelector('.tt-art-image').style.backgroundImage, /case-11-b-tawny-owl\.webp/,
    'The owl illustration belongs with the original bird-sleep claim.');
  assert.equal(animals.exhibits[1].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated owl exhibit must not show a placeholder.');
  assert.match(animals.exhibits[2].querySelector('.tt-art-image').style.backgroundImage, /case-11-c-goldfish\.webp/,
    'The goldfish illustration belongs with the original memory claim.');
  assert.equal(animals.exhibits[2].querySelector('.tt-art-placeholder').hidden, true,
    'The illustrated goldfish exhibit must not show a placeholder.');
  const past = await boot('?case=2');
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
  const science = await boot('?case=12');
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
  const plants = await boot('?case=13');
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
  const cold = await boot('?case=15');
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
  const ancient = await boot('?case=16');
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
  const senses = await boot('?case=20');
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
  const finalAnimals = await boot('?case=19');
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
  const unmatched = await boot('?case=1');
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

  const citedCase = await boot('?case=11');
  assert.ok(citedCase.backs[1].querySelector('.tt-back-sources').textContent === '',
    'Cited exhibits should not contain source-review placeholder text.');
  const newlyCitedCase = await boot('?case=3');
  for (const card of newlyCitedCase.backs) {
    assert.ok(card.querySelector('.tt-back-sources').children.length > 0,
      'Previously uncited exhibits must now provide references.');
  }

  const saved = { 'learner-a': { 'arcade:truth-trap': { currentIndex: 3, cases: { '3': { playerAnswer: 'C', revealed: true, solved: true, correct: true } }, progress: { covered: 1, total: 20 } } } };
  const resumed = await boot('', { states: saved });
  assert.equal(resumed.cover.hidden, false);
  assert.equal(resumed.workspace.hidden, true);
  assert.equal(resumed.getWrites(), 0, 'Opening the cover must not write progress.');
  assert.equal(resumed.document.getElementById('tt-start-label').textContent, 'CONTINUE INVESTIGATION');
  resumed.document.getElementById('btn-start').click();
  assert.equal(resumed.window.location.searchParams.get('case'), '6');
  assert.equal(resumed.document.getElementById('tt-flip-toolbar').hidden, false);
  resumed.changeLearner('learner-b');
  assert.equal(resumed.workspace.hidden, false);
  assert.equal(resumed.document.getElementById('tt-flip-toolbar').hidden, true);
  assert.equal(resumed.window.location.searchParams.get('case'), '1');
  resumed.exhibits[0].click();
  resumed.document.getElementById('tt-accuse').click();
  assert.equal(saved['learner-a']['arcade:truth-trap'].currentIndex, 5);
  assert.equal(saved['learner-a']['arcade:truth-trap'].currentCaseId, '3');
  assert.equal(saved['learner-b']['arcade:truth-trap'].progress.covered, 1);
  resumed.changeLearner('learner-a');
  assert.equal(resumed.window.location.searchParams.get('case'), '6');
  assert.equal(resumed.document.getElementById('tt-flip-toolbar').hidden, false);
  const coverSwitch = await boot('', { states: saved });
  coverSwitch.changeLearner('learner-b');
  assert.equal(coverSwitch.workspace.hidden, true);
  assert.equal(coverSwitch.cover.hidden, false);
  assert.equal(coverSwitch.getWrites(), 0);
  assert.equal(coverSwitch.analytics.includes('start'), false);

  const legacyStates = { 'learner-a': { 'arcade:truth-trap': {
    currentIndex: 3, cases: { '3': { playerAnswer: 'C', revealed: true, solved: false, correct: true } },
    progress: { covered: 0, total: 20 }
  } } };
  const legacy = await boot('', { states: legacyStates });
  legacy.document.getElementById('btn-start').click();
  assert.equal(legacy.document.getElementById('tt-flip-toolbar').hidden, false);
  legacy.document.getElementById('tt-flip-next').click();
  assert.equal(legacyStates['learner-a']['arcade:truth-trap'].cases['3'].solved, true);
  assert.equal(legacyStates['learner-a']['arcade:truth-trap'].progress.covered, 1);
  assert.equal(legacy.window.location.searchParams.get('case'), '7');

  const resetStates = {
    'learner-a': { 'arcade:truth-trap': { currentIndex: 14, cases: { '0': { solved: true }, '14': { playerAnswer: 'B', revealed: true, solved: true, correct: true } }, progress: { covered: 2, total: 20 } }, 'arcade:would-you-rather': { progress: { covered: 5 } } },
    'learner-b': { 'arcade:truth-trap': { currentIndex: 7, cases: { '7': { solved: true } }, progress: { covered: 1, total: 20 } } }
  };
  const resetting = await boot('?case=1&keep=yes#test', { states: resetStates });
  const resetControl = id => resetting.document.getElementById('tt-reset' + id);
  const otherLearner = JSON.stringify(resetStates['learner-b']);
  const otherGame = JSON.stringify(resetStates['learner-a']['arcade:would-you-rather']);
  const before = JSON.stringify(resetStates);
  const writesBefore = resetting.getWrites();
  resetControl('').click();
  assert.equal(resetControl('-dialog').open, true);
  resetControl('-cancel').click();
  assert.equal(resetControl('-dialog').open, false);
  assert.equal(resetting.getWrites(), writesBefore);
  assert.equal(JSON.stringify(resetStates), before);
  resetControl('').click();
  resetting.changeLearner('learner-b');
  assert.equal(resetControl('-dialog').open, false);
  resetControl('-confirm').click();
  assert.equal(JSON.stringify(resetStates['learner-b']), otherLearner);
  resetting.changeLearner('learner-a');
  resetControl('').click();
  resetControl('-confirm').click();
  assert.equal(resetControl('-dialog').open, false);
  assert.equal(resetting.window.location.searchParams.get('case'), '1');
  assert.equal(resetting.window.location.searchParams.get('keep'), 'yes');
  assert.equal(resetting.window.location.hash, '#test');
  assert.equal(resetting.document.getElementById('tt-flip-toolbar').hidden, true);
  assert.equal(resetting.document.getElementById('tt-accuse').disabled, true);
  const resetRecord = resetStates['learner-a']['arcade:truth-trap'];
  assert.equal(resetRecord.status, 'available');
  assert.equal(resetRecord.completedAt, null);
  assert.equal(resetRecord.currentIndex, 0);
  assert.equal(resetRecord.currentCaseId, '14');
  assert.equal(resetRecord.progress.covered, 0);
  assert.equal(Object.keys(resetRecord.cases).length, 20);
  assert.ok(Object.values(resetRecord.cases).every(c => !c.solved && !c.revealed && c.playerAnswer === null && c.correct === null));
  assert.equal(JSON.stringify(resetStates['learner-b']), otherLearner);
  assert.equal(JSON.stringify(resetStates['learner-a']['arcade:would-you-rather']), otherGame);
  const reopened = await boot('', { states: resetStates });
  assert.equal(reopened.document.getElementById('tt-start-label').textContent, 'ENTER THE TRAP');
  reopened.document.getElementById('btn-start').click();
  assert.equal(reopened.window.location.searchParams.get('case'), '1');
  const anonymous = await boot('?case=15', { sessionId: null });
  anonymous.document.getElementById('tt-reset').click();
  anonymous.document.getElementById('tt-reset-confirm').click();
  assert.equal(anonymous.window.location.searchParams.get('case'), '1');
  assert.equal(anonymous.getWrites(), 0);

  // An old unstarted save should receive the new opener, not the old Case 01.
  const unstarted = await boot('', { states: { 'learner-a': { 'arcade:truth-trap': { currentIndex: 0, progress: { covered: 0, total: 20 }, cases: {} } } } });
  unstarted.document.getElementById('btn-start').click();
  assert.equal(unstarted.document.querySelector('.tt-case-heading h1').textContent, 'Nature Refuses to Behave');

  // A learner who already finished Venus must not be forced to replay it.
  const mixedStates = { 'learner-a': { 'arcade:truth-trap': { currentIndex: 11, cases: {
    '11': { playerAnswer: 'A', revealed: true, solved: true, correct: true },
    '0': { playerAnswer: 'A', revealed: true, solved: true, correct: true }
  }, progress: { covered: 2, total: 20 } } } };
  const mixed = await boot('', { states: mixedStates });
  mixed.document.getElementById('btn-start').click();
  assert.equal(mixed.window.location.searchParams.get('case'), '2');
  mixed.document.getElementById('tt-flip-next').click();
  assert.equal(mixed.window.location.searchParams.get('case'), '4');
  assert.equal(mixedStates['learner-a']['arcade:truth-trap'].currentCaseId, '2');
  assert.equal(mixedStates['learner-a']['arcade:truth-trap'].progress.covered, 2);
  const again = await boot('', { states: mixedStates });
  again.document.getElementById('btn-start').click();
  assert.equal(again.window.location.searchParams.get('case'), '4');

  // Non-linear navigation must preserve case identities, pending selections,
  // completed counts, next unfinished behaviour, and other learners.
  const nav = await boot('');
  nav.document.getElementById('btn-start').click();
  const picker = nav.document.getElementById('tt-case-picker');
  const pickerButton = nav.document.getElementById('tt-header-position');
  const options = nav.document.getElementById('tt-picker-grid').children;
  const progress = () => nav.states['learner-a']['arcade:truth-trap'].progress.covered;
  const jump = index => { pickerButton.click(); options[index - 1].click(); };
  assert.equal(options.length, 20);
  const beforePicker = nav.getWrites();
  pickerButton.click();
  assert.equal(picker.open, true);
  assert.equal(options[0].dataset.current, 'true');
  assert.equal(nav.document.getElementById('tt-picker-progress').textContent, '0 of 20 completed');
  assert.equal(options[0].children[1].children[1].textContent, 'Not started · Current');
  assert.equal(options[1].children[1].children[1].textContent, 'Not started');
  nav.document.getElementById('tt-picker-close').click();
  assert.equal(picker.open, false);
  assert.equal(nav.getWrites(), beforePicker);
  nav.exhibits[2].click();
  jump(6);
  assert.equal(nav.window.location.searchParams.get('case'), '6');
  assert.equal(progress(), 0);
  assert.equal(nav.document.getElementById('tt-accuse').disabled, true);
  assert.equal(nav.states['learner-a']['arcade:truth-trap'].cases['14'].playerAnswer, 'C');
  const navResume = await boot('', { states: nav.states });
  navResume.document.getElementById('btn-start').click();
  assert.equal(navResume.window.location.searchParams.get('case'), '6');
  nav.exhibits[0].click();
  nav.document.getElementById('tt-accuse').click();
  assert.equal(progress(), 1);
  pickerButton.click();
  assert.equal(options[5].dataset.state, 'complete');
  assert.equal(options[0].dataset.state, 'pending');
  assert.equal(options[0].children[1].children[1].textContent, 'In progress');
  assert.equal(options[5].children[1].children[1].textContent, 'Completed · Current');
  options[0].click();
  assert.equal(nav.document.getElementById('tt-accuse').querySelector('.tt-accuse-label').textContent, 'Accuse exhibit C');
  assert.equal(progress(), 1);
  jump(6);
  assert.equal(nav.document.getElementById('tt-flip-toolbar').hidden, false);
  assert.equal(nav.document.getElementById('tt-flip-next').textContent, 'Next case →');
  assert.equal(progress(), 1);
  jump(5);
  nav.exhibits[0].click();
  nav.document.getElementById('tt-accuse').click();
  assert.equal(nav.document.getElementById('tt-flip-next').textContent, 'Next case →');
  nav.document.getElementById('tt-flip-next').click();
  assert.equal(nav.window.location.searchParams.get('case'), '7');
  assert.equal(progress(), 2);
  pickerButton.click();
  nav.changeLearner('learner-b');
  assert.equal(picker.open, false);
  assert.equal(nav.window.location.searchParams.get('case'), '1');
  pickerButton.click();
  assert.equal(options[5].dataset.state, 'unfinished');
  nav.document.getElementById('tt-picker-close').click();
  nav.changeLearner('learner-a');
  assert.equal(nav.window.location.searchParams.get('case'), '7');
  assert.equal(progress(), 2);
  const isolatedNav = await boot('?case=1&preview=1', { states: nav.states });
  const savedNavigation = JSON.stringify(nav.states);
  isolatedNav.document.getElementById('tt-header-position').click();
  isolatedNav.document.getElementById('tt-picker-grid').children[19].click();
  assert.equal(isolatedNav.window.location.searchParams.get('case'), '20');
  assert.equal(isolatedNav.getWrites(), 0);
  assert.equal(JSON.stringify(nav.states), savedNavigation);

  // Full fresh playthrough must visit every case once, persist original IDs,
  // and retain completion until the player chooses a new investigation.
  const full = await boot('');
  full.document.getElementById('btn-start').click();
  for (let i = 0; i < displayCases.length; i++) {
    assert.equal(full.window.location.searchParams.get('case'), String(i + 1));
    full.exhibits[0].click();
    full.document.getElementById('tt-accuse').click();
    const stored = full.states['learner-a']['arcade:truth-trap'];
    assert.equal(stored.currentCaseId, String(displayOrder[i] - 1));
    assert.equal(stored.cases[stored.currentCaseId].solved, true);
    assert.equal(stored.progress.covered, i + 1);
    if (i < displayCases.length - 1) full.document.getElementById('tt-flip-next').click();
  }
  assert.equal(full.states['learner-a']['arcade:truth-trap'].status, 'complete');
  assert.equal(full.finish.hidden, true, 'Keep the final verdict available for discussion.');
  assert.equal(full.document.getElementById('tt-flip-toolbar').hidden, false);
  assert.equal(full.document.getElementById('tt-flip-next').textContent, 'Close the investigation →');
  full.document.getElementById('tt-flip-next').click();
  assert.equal(full.finish.hidden, false);
  assert.equal(full.workspace.hidden, true);
  assert.equal(full.cover.hidden, true);
  assert.equal(full.window.location.searchParams.get('case'), null);
  assert.equal(full.states['learner-a']['arcade:truth-trap'].progress.covered, 20);
  const completeTimestamp = full.states['learner-a']['arcade:truth-trap'].completedAt;
  const startCount = full.analytics.filter(value => value === 'start').length;
  full.document.getElementById('tt-finish-review').click();
  assert.equal(full.document.getElementById('tt-case-picker').open, true);
  full.document.getElementById('tt-picker-grid').children[0].click();
  assert.equal(full.finish.hidden, true);
  assert.equal(full.workspace.hidden, false);
  assert.equal(full.window.location.searchParams.get('case'), '1');
  assert.equal(full.document.getElementById('tt-flip-toolbar').hidden, false);
  assert.equal(full.states['learner-a']['arcade:truth-trap'].progress.covered, 20);
  assert.equal(full.states['learner-a']['arcade:truth-trap'].completedAt, completeTimestamp);
  assert.equal(full.analytics.filter(value => value === 'start').length, startCount);
  full.document.getElementById('tt-flip-next').click();
  assert.equal(full.finish.hidden, false);
  const completedSnapshot = JSON.stringify(full.states['learner-a']);
  const finishedAgain = await boot('', { states: full.states });
  assert.equal(finishedAgain.finish.hidden, false);
  assert.equal(finishedAgain.getWrites(), 0, 'Opening the finish screen never clears completed progress.');
  finishedAgain.changeLearner('learner-b');
  assert.equal(finishedAgain.finish.hidden, true);
  assert.equal(finishedAgain.cover.hidden, false);
  finishedAgain.changeLearner('learner-a');
  assert.equal(finishedAgain.finish.hidden, false);
  assert.equal(JSON.stringify(full.states['learner-a']), completedSnapshot);
  finishedAgain.document.getElementById('tt-finish-restart').click();
  assert.equal(finishedAgain.finish.hidden, true);
  assert.equal(finishedAgain.workspace.hidden, false);
  assert.equal(finishedAgain.window.location.searchParams.get('case'), '1');
  assert.equal(full.states['learner-a']['arcade:truth-trap'].progress.covered, 0);
  assert.equal(full.states['learner-a']['arcade:truth-trap'].completedAt, null);

  const anonymousFull = await boot('', { sessionId: null });
  anonymousFull.document.getElementById('btn-start').click();
  for (let i = 0; i < 20; i++) {
    anonymousFull.exhibits[0].click();
    anonymousFull.document.getElementById('tt-accuse').click();
    anonymousFull.document.getElementById('tt-flip-next').click();
  }
  assert.equal(anonymousFull.finish.hidden, false);
  assert.equal(anonymousFull.getWrites(), 0);
  anonymousFull.document.getElementById('tt-finish-restart').click();
  assert.equal(anonymousFull.window.location.searchParams.get('case'), '1');

  const completedCases = Object.fromEntries(Array.from({ length: 20 }, (_, i) => [String(i), { solved: true }]));
  const completed = await boot('', { states: { 'learner-a': { 'arcade:truth-trap': { currentIndex: 19, status: 'complete', cases: completedCases, progress: { covered: 20, total: 20 } } } } });
  assert.equal(completed.finish.hidden, false);
  assert.equal(completed.getWrites(), 0);
  assert.equal(completed.states['learner-a']['arcade:truth-trap'].progress.covered, 20);
  completed.document.getElementById('tt-finish-restart').click();
  assert.equal(completed.window.location.searchParams.get('case'), '1');
  assert.equal(completed.states['learner-a']['arcade:truth-trap'].progress.covered, 0);

  for (const query of ['', '?case=21', '?case=999', '?case=4x', '?case=0']) {
    const normal = await boot(query);
    assert.equal(normal.cover.hidden, false);
    assert.equal(normal.workspace.hidden, true);
    assert.match(normal.document.querySelector('.tt-case-number').textContent, /Case 01/);
    normal.document.getElementById('btn-start').click();
    assert.equal(normal.workspace.hidden, false);
    assert.equal(normal.window.location.searchParams.get('case'), '1');
  }
  console.log('Truth Trap: public entry, 20-case order, evidence, discussions, verdicts, wildcard, artwork, learner continuity and navigation verified.');
})().catch(error => { console.error(error); process.exitCode = 1; });
