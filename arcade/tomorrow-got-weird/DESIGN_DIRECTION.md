# Tomorrow Got Weird — Design direction

> **22 December 2026 — repository organisation:** The prototype was promoted to the official game on 21 December. The active source and assets are now in `arcade/tomorrow-got-weird/`, with three adventures. The original scenario deck is preserved in `arcade/archive/tomorrow-got-weird/`. The implementation snapshot and historical references below describe development at their stated dates; use the current source for current behaviour.
## Design direction · 20 December 2026

**Implementation snapshot** · [Atlas main at 72ad327](https://github.com/VagabonDigital/Atlas/commit/72ad32783c4f0ac594cab087c2a3cc7e03fbc35a) · [Game source](./index.html) · [Audio naming](./AUDIO_NAMING.md)

Two adventures are playable in the prototype. Each has four conversation destinations. The gold door is a teaser. Three complete adventures define the intended initial release. The original public game and its existing progress remain separate.

Sections 1–7 guide current work. “Implemented” describes the source at the commit above. “Approved direction” records product decisions still to build. “Proposal” identifies open creative work. The historical record preserves earlier decisions, scripts and experiments. Check current source whenever behaviour matters.

> The future should feel like a place. The revelation should feel like an event. The humans' conversation should remain the game.

## 1. Experience and product identity

Tomorrow Got Weird is an immersive, future-hopping conversational adventure for two adults, usually a tutor and learner on a shared screen in a live lesson. Both are travellers, not examiner and examinee. The Intelligence is a recurring fictional character with a different manifestation and personality in each future. The humans bring their own personalities, opinions, curiosity, humour, imagination and experiences.

The original game's speculative questions are an important creative foundation, not an embarrassment to remove. The prototype should fulfil their cinematic promise: visit actual-feeling places, interact with the future, experience an interesting challenge/reveal, then spend time somewhere extraordinary. The richer game does not have to turn every question into a competitive mechanic.

**Release scope.** Give a pair a satisfying adventure in one visit and a reason to come back for a particular place. Three adventures with roughly four places each are enough to consider replacing the original. Five adventures remain a possible expansion. Judge the switch by the quality of the journeys, the return experience and the safety of the migration.

Two valid routes to conversational value: conversation as a mechanic, and conversation as a powerful springboard around meaningful decisions, revelations and extraordinary circumstances. In primary adventures the activity needs a genuine source of fun beyond educational utility. In explicitly unlocked leisure/exploration spaces, exceptional prompts and atmosphere can themselves be the payoff. Do not force artificial stakes into these quieter spaces. The whole product still needs to survive adult enjoyment and repeat-tutor tests.

The product-led acquisition/retention opportunity is a distinctive, visually memorable universe that tutors want to demonstrate, learners want to explore, and returning pairs can continue rather than restart every lesson. This is a hypothesis, not measured acquisition or retention evidence. No claim that competitors do not exist.

## 2. Design, interaction and production principles

- **Adult depth, accessible language.** B1-friendly syntax and concrete circumstances, sophisticated ideas, room for longer conversations. Allow fictional answers or an unpressured pass for sensitive questions. Avoid rote classroom interview material, forced disclosures and morally obvious answers.
- **Two real people.** Both should have clear ownership and opportunities to speak, react and influence. Shared-screen operation must not turn the tutor into the main player. Do not require a separate device for the City assessment.
- **One interface, two owners.** A shared option set can serve two independent selections through traveller selectors and clear ownership markers. Do not duplicate the same three choices in two large panels. Independence means each human chooses for themselves; it does not mean secrecy. Both see the same screen, and can edit before committing a round. Where a future prediction mechanic genuinely requires hidden choices, simultaneous verbal/finger-number commitment before recording is an honour-system option; it does not provide verifiable private inputs. Separate private views are a capability to evaluate only when needed.
- **Distinct experience, coherent standards.** The main sequences need not look or play alike. Share quality, accessibility, interaction conventions and relevant existing controls, not a forced palette, identical layout, terminal decision structure or universal game mechanic. The Clinic's cyan/violet clinical identity and the City's warm gold/organic identity can differ substantially.
- **Environment first.** Full-bleed, convincing places with visual depth and restrained ambient motion. Keep the character, skyline and important environmental objects visible. Interactive elements should feel like they belong in the setting, not a generic website layered on it. Prefer compact glass surfaces, meaningful SVG symbols, careful spacing and strong hierarchy to oversized opaque dashboards.
- **Only show what matters now.** Narration does not need to be permanently duplicated as a large on-screen paragraph. Keep the actual question, answer options, decision ownership, essential instructions and available actions clear. Spoken dialogue needs an accessible transcript and a robust visible fallback. Do not remove essential information in the name of visual purity.
- **Pacing and feedback.** One clear action at a time, immediate selected-state feedback, deliberate transitions, a satisfying reveal, and unrestricted human discussion. No automatic advancement in the middle of talk. Motion explains state or enhances payoff; ambient motion stays peripheral. Respect reduced motion, keyboard/touch operation, colour-independent ownership, contrast and ordinary laptop screen-share conditions.
- **Audio hierarchy.** Voices, meaningful effects and ambience should support human conversation. A future room may have its own quiet atmospheric sound; the current City ambient video is muted. Investigate low-volume, independently controllable ambience, sensible mute behaviour, and no overlapping voices. Do not assume any new ambient sound package already exists.
- **Evidence discipline.** Source change, code check, commit, deployment, rendered inspection, founder walkthrough and actual two-person play are distinct. Do not use audit consensus, generated mockups or excitement as proof of fun. Use the cheapest relevant test and improve the game from behaviour, not speculative complexity.

### 2.1 Visual production workflow

A meaningful improvement emerged when the founder saw high-fidelity image-generated interface concepts for Perfect City. Generating the environment alone and then improvising CSS produced a much less ambitious interface. The approved working method for major sequences is now:

1. Establish the mechanic, roles, core interaction states and payoff sufficiently to design real screens.
2. Produce a convincing, text-free environment/character master with enough negative space for interaction.
3. Generate high-fidelity concepts of that same environment with interface treatments for materially distinct states: arrival, active choice, reveal/results, destination/reward selection, or other genuinely necessary states. Aim high visually, but evaluate the actual functionality, legibility and space requirements independently.
4. Preserve the preferred clean environment and concept references separately. Concept images communicate composition, hierarchy, typography, materials, light and atmosphere; they are not functional UI assets. Do not bake buttons, text, result graphics or decorative UI into the playable video.
5. Animate the approved clean master as appropriate, and implement the interface in live HTML/CSS/SVG. Keep text sharp and responsive. Recreate the visual language rather than chasing every generated flourish or impossible layout.
6. Inspect in the actual browser over the real still/video at representative laptop, smaller landscape and touch sizes. Iterate on concrete visual problems; verify audio and navigation. Test actual conversation before scaling content.

Keep this workflow local to the game. The City concept references are in `assets/perfect-city/Perfect City Concept/`. Use them to judge composition and interaction against the live scene. The clean still and animation are separate assets.

## 3. The Intelligence

**One Intelligence, many manifestations.** Curiosity about human desire, contradictions and individuality gives the recurring character coherence. Local voices, personality, relationship to the travellers, physical form and dramatic purpose may vary. The Clinic is composed, clinically curious and wry; the City is a gracious, elegant, subtly amused civic representative, not royalty, a teacher, therapist, hostile immigration officer or omniscient judge.

The Intelligence is an authored character responding to explicit game state. It cannot actually hear or interpret human speech. Never imply the system knows an unrecorded answer, use fabricated personalised callbacks, or pretend to assess language, character or human worth. A comically unreliable fictional diagnostic based on recorded choices is legitimate when framed as fiction. This is not live AI adjudication or real psychological profiling.

Use characterful recorded lines to establish the place, pose intriguing questions, clarify rules, reveal outcomes and move between phases. Silence is valuable. Audio-first presentation, not audio-only: provide replay, skip, mute and a readable transcript; ensure essential actions remain clear, even when audio sharing fails. Actual audio completion/skip/error is preferred to arbitrary timers; never interrupt ongoing human discussion.

Mirai hosts the Temporal Intuition Experiment. The City's host voices its introduction and questions. Record clean scripts with separate performance direction, audition the takes and check transcripts against the selected audio. The eleven older Clinic recordings belong to the enhancement encounter in the historical record. Check the active voice mappings before commissioning pickups.

## 4. World architecture, journey and replayability

### 4.1 Adventure and local exploration

An adventure introduces a striking place, a local Intelligence, an activity with a clear purpose and a payoff. Admission lets the travellers choose where to spend their time. Each local destination needs a setting worth entering and a conversational idea strong enough to sustain a lesson. A pair can leave after one question. Room count is a guide. Cut a weak room before building filler.

### 4.2 The Interstice · implemented

In normal play, Enter Tomorrow takes the travellers through the wormhole into the Interstice. The three doors use questions to invite a choice.

| Door | Question | Current behaviour |
| --- | --- | --- |
| Cyan · left | What if nothing ever went wrong? | Perfect City · Singapore, 2184 |
| Violet · centre | What if you could live forever? | Human Evolution Clinic · New Tokyo, 2126 |
| Gold · right | What if we weren’t alone? | Coming soon · no travel action |

The centre button still has the internal key `right`. Route by the destination it opens. The gold door has no active route. The two playable doors take travellers through the tunnel, then show the place, year and destination on an opaque midnight-blue card. The scene loads behind it. The 300 ms title entrance is part of a minimum 2.2 s hold, followed by a 1 s dissolve. Media readiness can extend the hold.

**Interstice timing.** Times below start when the artwork is ready or the fallback fires. They describe the standard motion path.

| First arrival | Event |
| --- | --- |
| 0–0.7 s | Opaque destination backdrop conceals the portals. |
| 0.7–1.5 s | The oversized Interstice title fades in. |
| 1.5–3.4 s | Fully visible title holds for 1.9 s, matching the other arrivals’ minimum. |
| 3.4–4.4 s | Title and backdrop dissolve together. |
| 4.9 / 6.1 / 7.3 s | Cyan, violet and gold questions begin their individual fades. Each playable door becomes available as its fade starts. Navigation appears with gold. |

On subsequent visits in the same journey, the title is skipped. Controls and cyan appear immediately, violet follows at 250 ms and gold at 500 ms. Each question fades in over 350 ms. Reduced motion reveals the controls and choices together. End journey resets the normal introduction. The visit flag lives in memory and does not recognise a returning learner across sessions.

### 4.3 Local experience design

Each local experience earns its identity from an extraordinary place and a distinct conversational territory: personal storytelling, memories, culture, ethics, future technology, mystery, alien encounters, environmental possibilities, imaginative adventures, or playful social prediction. A room may be a pure conversation space; another may have a simple guessing, prediction or shared-choice interaction if it genuinely fits. These smaller activities should not silently grow into additional major sequences.

Basic experience: enter the environment → short orientation if needed → optional prompt surface, one excellent prompt at a time → next/another prompt when ready → choose another unlocked local experience or return to hub. Keep navigation clear and always provide a meaningful exit. No forced completion, attendance metric or reward for answering more prompts. No required narration per room question; lightweight readable prompt cards are intentional and help control audio-production cost. Ambient sound is optional and must not compete with the two humans.

The original Tomorrow Got Weird question catalogue and former Arcade concepts are raw material. In particular, Personal Lore (questions about one's life as a film, casting, title, turning points, stories) gains a natural home in a cinematic local experience. Other former concepts may be mined where they fit; don't import every abandoned standalone activity. Each prompt should belong in its place, inspire two-way exchange, be accessible and earn its inclusion. Curate variety and avoid repeats where practical; no need to invent a universal content engine.

### 4.3.1 Destination room editorial standard · 18 December 2026

The encounter earns entry. The destination gives two travellers time to talk. One question can occupy a whole lesson. Skipping it immediately is equally valid.

**Default interaction.** Present one self-contained invitation at a time. Include any essential trade-off in the premise. Leave follow-ups to the travellers. Keep Next question and a clear exit available. Preserve each room’s current prompt when switching rooms during a visit. Shuffle each bank, exhaust it before recycling and prevent an immediate repeat across the boundary. Avoid scores, timers, progress counters, recorded decisions and compulsory reveals. Any optional activity needs a clear conversational benefit.

**Check every prompt**

- **Belonging.** Why ask this here? A visible detail in the room can start a conversation.
- **Clarity.** Use concrete situations and familiar B1-friendly phrasing. Read it aloud once. Can someone answer without a second explanation?
- **Curiosity.** Give people something specific to imagine, remember or challenge.
- **Depth.** Look for a story, disagreement or surprising idea that might follow naturally.
- **Reciprocity.** Both people should have something to contribute, including a tutor who has seen the question before.
- **Accessibility.** Allow invention or an easy pass. Avoid specialist knowledge, forced disclosure and morally obvious answers.
- **Freshness.** Check neighbouring rooms for similar premises and predictable answers.

**Length and layout.** Count words by whitespace and characters including spaces. Use the following ranges as editorial guidance.

| Words | Review |
| --- | --- |
| 8–12 | Quick invitation |
| 13–20 | Usual target |
| 21–23 | Comfortable when the setup earns its space |
| 24–28 | Justify the extra detail |
| 29+ | Rewrite by default |

Flag anything over 150 characters. Inspect actual wrapping on a small phone, landscape screen and desktop. Keep the type readable, controls accessible and environment visible. Shorten awkward copy before reducing type size.

**Bank review.** Start with 20 distinct prompts per destination. Mix stories, humour, practical choices, invention, wonder and ethical questions. Review in shuffled order for repetitive wording, emotional load and overlap. No question should depend on a previous answer. Test conversational value with two people.

| Clinic workshop | Conversational territory |
| --- | --- |
| Genome Foundry | Your own body, senses, inherited traits and everyday consequences |
| Consciousness Lab | Memory, perception, emotion, dreams and identity |
| Immortality Chamber | Time, ageing, relationships, second chances and legacy |
| Speciation Workshop | How new branches of humanity adapt, live together and build communities |

Both adventures have four banks of 20 prompts each, 160 prompts across eight places. During a run each room keeps its own shuffled order and position. Exhausting a deck reshuffles it and avoids an immediate repeat. The workshops stand alone, independent of the former enhancement choices.

### 4.4 Returning to a place · approved direction

Keep the mystery on discovery and support recognition on return. Use the Interstice as the single hub.

| Learner state | Door identity | Action |
| --- | --- | --- |
| Unvisited | The question alone | Begin the adventure |
| Visited, incomplete | Reveal the destination name, place and year | Enter the adventure without granting room access |
| Completed | Retain the place identity | Offer Explore destinations, Replay adventure and Back |

Explore destinations should open the existing local gallery directly, skipping the tunnel, title and assessment. A learner returning for the Abyssal Observatory should be able to recognise Perfect City and reach the observatory without taking the test again. Replay starts a fresh run and preserves earned access. Back stays in the Interstice. Whether the original question remains alongside the place identity is an open layout decision. See §7.2 for the storage boundary.

### 4.5 First Contact · proposal

The gold question suggests a first meeting with another civilisation. A possible role for the Intelligence is a diplomatic intermediary who urgently needs two humans to explain birthdays. The pair could share a custom, discover how their hosts interpret it and receive an unexpected gift. One candidate ending asks the pair to agree which gift to take home, then reveals how it changes Earth.

Test whether both people shape the outcome, whether the second exchange still surprises them and whether taking a gift home creates genuine disagreement. The exchange, setting, year, host, rooms and ending remain open. Establish the central activity before producing final art or voice recordings.

## 5. Human Evolution Clinic · New Tokyo, 2126

### 5.1 Temporal Intuition Experiment · implemented

The centre portal opens `showForecast()`. The travellers initiate the neural interface. Mirai introduces herself, explains the Clinic’s history and purpose, proposes the experiment and gives the rules. The pair forecasts what happened in human evolution. The fun comes from discussing plausible futures and finding out which strange outcome the authors chose.

Each run draws two events apiece from Genetics, Mind, Longevity and Evolution. Each category contains three events, giving eight rounds from twelve. Both the event order and the choices shuffle. The pair submits one shared prediction per round. The reveal explains the outcome, then the pair advances when ready. Keep the explanation worth hearing even when the answer was obvious.

| Correct | Result | Admission |
| --- | --- | --- |
| 8 | An impossible result. | Distinction |
| 5–7 | Remarkably perceptive. | Distinction |
| 3–4 | Fascinatingly human. | Standard |
| 0–2 | An exceptionally useful failure. | Standard |

Both admission paths open all four workshops. The gallery leads to Genome Foundry, Consciousness Lab, Immortality Chamber and Speciation Workshop. See §4.3.1 for their editorial territories. The travellers can switch rooms through the gallery or leave for the Interstice. The normal journey can offer View results while the Clinic completion flag is set. This shortcut depends on current run state.

### 5.2 Voice and presentation

Mirai’s 35 recordings cover five introductory beats, twelve question and reveal pairs, four results and two admission variants. Follow `MIRAI_TRANSMISSIONS`, `miraiAudio()` and the audio elements for the actual mapping. Maintain the contrast between the intelligence’s slow luminous currents and everyday activity in the atrium. The room prompt should leave the scene visible and give either traveller space to respond.

The earlier pick-an-enhancement encounter survives in source and audio. It is outside the active portal route. Keep its scripts for reference and review dependencies separately before removing any legacy code.

### 5.3 Playtest focus

Watch for a tutor answering every forecast, a reveal interrupting a good discussion or a learner treating a low result as a language judgement. Verify the admission feels earned across every band. Check whether the pair actually wants to enter a second workshop.

## 6. Perfect City · Singapore, 2184

### 6.1 Current creative direction: the humanity assessment

**Setting:** An optimistic, technologically extraordinary post-scarcity Singapore, recognisable as an evolved real city rather than a generic garden utopia. Nobody needs to work for survival; humans still create, learn, explore, love, pursue challenges and find meaning. A composed, elegant, veiled civic Intelligence receives two travellers on an intimate garden terrace overlooking the city.

**Fictional catalyst:** During the Great Agentic War (2114–2122), rogue AI infiltrated the city. Advanced synthetic beings can be remarkably difficult to distinguish from humans. The city still uses powerful aligned AI; it has not become anti-technology or a secret dystopia. This local Intelligence is curious and cautious about new arrivals. Her absurd humanity test investigates ordinary human irrationality, habits, contradictions, imperfections and eccentricities.

The encounter's central question is “How human are you?” rather than “Which of you deserves citizenship?” The comic results may suggest one is suspiciously synthetic, both are human, both are oddly robotic, or other classifications. The purpose is playful personal discovery, not meaningful scientific detection. The deliberately eccentric criteria do not need to be plausible as a real CAPTCHA or psychology instrument. They do need to be amusing, legible within the fiction and honest about what inputs determine them.

**Core decision:** Both travellers answer the same question independently, rather than predicting each other. Use one common answer row and separate traveller ownership. No prediction score, winner-takes-all citizenship, weighted draw, sealed box or compulsory altruism dilemma in the active assessment. There is no need for a credible pass/fail security barrier: both travellers should get access regardless of their comic classifications. Preserve the possibility of a fun “robot” reveal, not punitive exclusion. The real payoff is admission to explore the city.

The founder also explored interviewing humans about their own century before the Intelligence explains hers. Keep this creative intention: questions about real present-day life have genuine conversational value, especially when the tutor and learner both answer. Avoid turning it into a long biographical ESL interview. The ordering/amount of personal opening, when to reveal the city's post-scarcity premise, and exact authored introduction remain unsettled. A brief city orientation followed by a test is the current implementation, not a requirement that eliminates an alternative curiosity-first structure. The voiced questions themselves should help the Intelligence feel like an interactive host. Any open question should create natural talk rather than pretending to feed an unimplemented speech algorithm.

Intended rhythm: arrival and intriguing invitation → unusual questions about human life → both select and freely discuss → anticipation → beautiful, humorous individual diagnostic reveal → welcome/admission → choose a real local destination → low-pressure exploration or return. The reveal is an event; the adventure is not over just because a score has been printed.

### 6.2 Humanity assessment · implemented

The cyan portal opens `showCity()`. Contact leads to welcome, history and rules. The Intelligence voices these three stages and all 24 questions. The recording lookup uses stable question IDs. Keep the controls and written prompts usable when a call carries no shared audio.

`createCityRun()` draws two questions from each of the H, C and A groups of eight and shuffles the six selected questions. Both travellers see the same three options and make their own editable selections. A round requires both answers before advancing. The visible choices let the travellers compare their reasoning. There is no secret ballot.

`cityAssess()` averages each traveller’s six authored option weights and rounds once before assigning a fictional classification.

| Rounded score | Classification |
| --- | --- |
| 85 and above | Almost certainly human |
| 65–84 | Probably human |
| 45–64 | Inconclusive |
| Below 45 | Suspiciously synthetic |

The result shows individual percentages. Both travellers proceed through the access ceremony to the destination gallery regardless of classification. They can revisit results, move between the gallery and rooms, and leave for the Interstice. `leaveCity()` clears the City run. Admission currently lasts for that run.

### 6.3 Content and classification quality

The content is the engine of this encounter. We need questions people genuinely want to answer, not just plausible three-choice quiz items. Use relatable behaviours from the travellers' own century, surprising contradictions, hilarious tiny decisions, personally revealing but safe choices, and occasional extraordinary future scenarios. The absurdity should arise from the situation and the Intelligence's interpretation, not deliberately complicated language. Humour may be subtle, ridiculous or unexpectedly affectionate.

Question quality criteria:
- Concrete, brief B1-friendly premise with three distinct, believable, conversation-worthy choices.
- None should repeatedly signal the obvious “correct human” answer. Over-obvious rational/irrational weight ordering invites optimisation rather than authentic self-expression. The current bank intentionally tests a broad comic direction but may be too transparent, shallow or culturally narrow. Do not treat these twelve drafts as final.
- The option selection should invite a story, explanation, comparison or spontaneous disagreement. Both humans can give different reasons for choosing the same option. Avoid reducing their personality to the selected category.
- Balance light/comic, familiar personal life and strange dilemmas; avoid forced grief, health, financial or other sensitive disclosure. Consider pass/replacement or hypothetical-answer support if needed. No timed response or mandatory “why” button after every answer.
- Curated random draws matter for repeat tutors, including any opening question. Sample once per encounter; prevent accidental repeats within a run. A tutor will eventually know the material, but the learner's response should remain new.
- Result copy should reflect only explicit state or authored comedic fiction. Never call a real person less human because they are efficient, quiet, neurodivergent, culturally different or less fluent. Avoid psychological claims, offensive stereotypes and moral ranking. Clarify fictional status without drowning the joke in disclaimers. Whether to show individual per-question analysis, multiple absurd diagnostic dimensions or only an overall score is not settled; prefer the smallest format that delivers the funniest reveal.

### 6.4 Interface and art direction

Keep the seated host and the garden terrace visible. Use champagne gold, warm translucent glass, restrained cyan accents and compact controls. Preserve clear ownership when switching travellers, show selected answers immediately and let the two diagnoses carry the reveal. The four destination cards are invitations to actual places. Keep the title, voice controls and room prompt readable over moving footage.

### 6.5 Environment and animation production

The City uses the clean still and ambient loop listed in §7.1. Preserve a recognisable future Singapore, distant architecture, terrace flowers and waterfalls, with an intimate veiled host. Her expression and movement should hold up through repeated lessons. The following Grok brief is retained as creative reference. Verify exported media independently.

> Create a seamless 15-second photorealistic ambient video loop in Full HD, 1920 × 1080, at 24 frames per second, preserving the original 16:9 composition. Use the uploaded reference image as both the exact start frame and the exact end frame.
>
> Maintain a completely stationary, locked camera throughout. Preserve the precise composition, perspective, framing, colours, lighting, architectural detail and visual appearance of the reference image. Retain all existing environmental elements and their original appearance.
>
> The seated woman maintains her relaxed posture throughout. Her head remains steady, and her gaze remains directed attentively towards the camera for the entire duration. She blinks naturally and softly a few times and breathes gently with subtle chest movement. Her opaque veil remains securely draped over her nose and mouth, moving delicately in the soft breeze alongside her clothing.
>
> The surrounding leaves and flowers sway gently but visibly. Waterfalls flow gracefully and continuously through the city. Distant clouds drift slowly and naturally across the sky.
>
> The existing futuristic aircraft in the upper-right sky moves gracefully along a subtle, continuous curved flight path, maintaining its original scale, appearance and realistic perspective. Its movement completes a seamless cycle, returning naturally to its starting position and orientation.
>
> The architecture, skyline, furniture and lighting remain perfectly stable. All movement feels calm, organic, physically convincing and consistent in intensity.
>
> Preserve the rich photographic realism, warm golden-hour lighting and extraordinary atmosphere of the original image.
>
> Every animated element follows a seamless cycle, returning naturally to its original state. The final frame matches the first frame precisely, creating an uninterrupted ambient experience that can repeat indefinitely.

This prompt is an artistic target: exact end-frame matching alone does not guarantee a good perceptual loop; flowing water/clouds/aircraft need continuity of movement as well as composition. Inspect actual full playback and loop boundary, eye direction, opacity of veil, facial consistency, scene stability, aircraft plausibility, aspect ratio, encoded quality and file size. A subtle hovering aircraft or a still may be better than a distracting contrived flight if the generated loop fails. Preserve the working asset until the replacement is approved. Swap matching still/poster and video together when ready, maintain muted lifecycle and reduced motion fallback. The founder wants the proper interface built over the preferred environment once it is available; until then the existing asset remains a valid implementation substrate.

### 6.6 Implemented destinations

| Destination | Conversation territory | Example invitation for writers |
| --- | --- | --- |
| The Celestial Table | Dining, guests and cultural rituals | Which dish from your century would you put on the menu here? |
| Cinema Beyond Reality | Immersive stories and personal lore | Who would you cast to play you in a film about your life? |
| The Abyssal Observatory | Underwater discovery and mystery | What would you hope to see through the glass? |
| The Orbital Lounge | Travel, distance and perspective | What would you miss first if you lived above Earth? |

The examples illustrate tone. `CITY_DESTINATIONS` holds the playable prompts. Preserve a mix of easy observations, funny stories and larger questions.

### 6.7 Audit history and what not to reintroduce

The City went through multiple independent written audits (ChatGPT, Gemini, Claude and earlier fourth auditor). These investigated a cooperative impossible project, perfect-day planning, human archive/reconstruction, civic choices, Testimony → Gift → Permit, competitive citizenship/interview, trait tagging, compatibility profiling, invitation auction, peer nomination, transparent lottery, individual/cooperative prediction, weighted petal draws, mystery-box counsel and reward exchanges. The useful conclusions were: strong questions, active reciprocal attention, honest explicit inputs, production economy, equal human agency, and a real satisfying payoff matter. Avoid ranking people on fluency and pretending to understand speech; a desired specific prize and a generosity test can both distort interaction.

Competitive prediction was genuinely promising and briefly implemented. The hidden-prize refinement removed dependence on wanting citizenship; simultaneous number reveal was a useful shared-screen technique. However, the founder questioned motivation, overly hypothetical predictions, the cost of ten bespoke adventures and an ending where gifts were never used. The current design pivot uses the playful humanity diagnostic and actual explorable destinations instead. This is not proof the prediction idea was bad. Retain it as a potential later sequence/optional local activity, not a mechanic to stack into the current humanity test by default. Earlier rules, banks and prize pairs are preserved in the historical record. Do not resurrect them because a previous audit praised them.

## 7. Production, ownership and release

### 7.1 Files and media · implemented

The prototype lives in `VagabonDigital/Atlas` under `arcade/tomorrow-got-weird-proto/`. Its `index.html` owns the game logic, interface, styles and question banks. Follow the root [repository guardrails](../../README.md). Keep game-specific work here. Reuse the existing Atlas session, bridge and shared Arcade chrome. Leave the public original at `arcade/tomorrow-got-weird/` and its progress intact until migration.

| Under `assets/` | Active media |
| --- | --- |
| `portal/` | `portal.webp` and `portal.mp4` for travel |
| `interstice/` | `interstice.png` and `interstice.mp4` for the three doors. The `-old` copies are backups. |
| `clinic/` | `clinic-atrium.png` and `clinic-atrium-loop.mp4` |
| `clinic/audio/` | Mirai recordings and eleven older Clinic narrations |
| `clinic/destinations/<workshop>/` | One still and one `-loop.mp4` per workshop. Genome Foundry uses PNG. The other three use WebP. |
| `perfect-city/` | `perfect-city.png` and `perfect-city.mp4` |
| `perfect-city/audio/` | Host recordings and production records |
| `perfect-city/destinations/<place>/` | `cityRoomAsset()` resolves the folder name plus matching PNG and MP4 filenames. |

The runtime mutes the ambient videos in the Interstice, City, Clinic and their rooms. Keep supplied ambient tracks in production masters. Treat audible playback, volume and voice mixing as separate decisions. Check still fallback, reduced motion and transitions whenever a loop changes.

### 7.2 Learner continuity

**Implemented.** The prototype registry ID is `arcade:tomorrow-got-weird-proto`. With an active session and bridge, `saveState()` calls `Bridge.upsertSessionState(session.id, REGISTRY_ID, …)`. The payload includes status, completion time, label, position, progress, prototype phase and last-touch time. The in-memory `clinicCompleted` flag drives the completion status and one-unit progress indicator. It is set on reaching the forecast result and cleared by Clinic reset. The payload contains no separate Clinic flag, City completion record or room unlocks. The game does not restore those unlocks on entry. A status of completed cannot establish which rooms a learner has earned.

The [Atlas bridge](../../shared/atlas-bridge.js) merges state under the session and registry keys. The [session panel](../../shared/atlas-session-panel.js) loads [learner sessions](../../shared/atlas-learner-sessions-cloud.js), which loads the [continuity authority](../../shared/atlas-learner-continuity-cloud-authority.js). The authority references `learner_continuity_state`. This is an integration path identified in source. End-to-end restore for this game remains unverified.

**Approved direction.** Reuse this boundary where appropriate. Separate durable visited worlds, completed adventures and stable unlocked place IDs from temporary rounds, room order and reveal timers. A replay must preserve existing access. A preview must never award it. Keep each learner’s progress isolated.

**Before writing progress.** Verify the read and merge behaviour, the handling of the Shared learner and guests, reset semantics, refresh, reconnect and switching learners. Agree the exact completion event for each adventure and how existing prototype and public records will be treated. Test that an ordinary save or replay cannot erase another world’s unlocks. Avoid parallel storage.

### 7.3 Build order and release checks

1. Check both current adventures in the browser and in real lessons. Resolve blockers affecting access, audio, navigation and conversation.
2. Prove the third activity with two people before committing to full production. Build its adventure and local places once the activity works.
3. Implement and test the return flow in §4.4 with learner continuity. Verify direct gallery access and replay independently.
4. Rehearse migration of the original entry point and progress. Check existing links, learner records and rollback before switching the public game. Reassess expansion after release.

**Verification.** Exercise normal entry as well as `?dev=interstice`, `?dev=city` and `?dev=clinic`. These previews bypass prototype session writes. Check first arrival, early door selection, rapid return, End journey, reduced motion, narrow screens, keyboard focus and media failure. Test both travellers’ selections, shuffled question and answer integrity, all score bands, room switching and prompt cycling. Keep code checks, deployment, rendered inspection and two-person playtests distinct.

Inspect the actual rendered scene and actual calls: visual concept fidelity, reading/ownership on typical shared screens, comprehension without tutor rescue, natural reactions and reciprocal exchanges, a memorable reveal, meaningful desire to enter a local place, easy room switching/exit, replay value for returning tutors and willingness to revisit in another lesson. Ask fluent adult pairs whether it is enjoyable independent of learning. Keep questions funny rather than socially judgemental. Observe both quiet and talkative participants; don't equate length of talk with interactivity or require continuous speech.

---

# Historical decision and implementation records — superseded where inconsistent

The following preserves detailed previous work for recovery and comparison. It is not the current roadmap. In particular the old ten-destination aspiration, random unvisited-door architecture, Flow-first/no-subscription position, competitive prediction/scoring/prize rules and former hotel are historical. Do not apply them to the current City or hub merely because they are detailed. The previous version of this document is also recoverable in Git (blob b8bb08aaf97824d052a9973453c5492294cc8c2a).

## Superseded prototype snapshots · archived 20 December 2026

These extracts preserve the old routes, enhancement scripts, assessment snapshot and production notes for comparison. Their section numbers and instructions belonged to an earlier build.

Clinic recording baseline: eleven selected recordings in assets/clinic/audio/. Google AI Studio, selected speaker “The Clinic Intelligence 1”; Gemini 3.8 Flash TTS and temperature 1 were recorded observations of the production UI, exact underlying voice ID not established. Verify before recording more. Supply clean scripts plus separate performance direction (tone, emphasis, natural pauses, occasional subtle laughs/breaths only where useful); audition actual takes, preserve the selected recordings and align transcripts. City voice, final scripts and question recordings are not produced or integrated yet.

### 4.4 Current Interstice and route reality — not the new hub

Current source still uses the separate crossroads scene with two front-facing gates, a timed title/teaser reveal and the older normal-journey restrictions. The current replacement still/video are referenced under assets/interstice/interstice.png and assets/interstice/interstice.mp4; the earlier historical record documents the approved twilight-lake art, 0.5× provisional playback, native image-registered gateway interactions, timing and responsive treatment. Retain that detailed history for restoration. The right longevity teaser is illustrative only. The left gateway reaches Perfect City in development mode through the accelerated portal and arrival; normal journey onward dispatch is unfinished. Neither the new five-world hub nor local destination unlocking is implemented. No reason to reopen the Interstice video production now; revisit its art and layout when the new hub actually needs them.

URLs:
- Original public game: https://atlasfortutors.com/arcade/tomorrow-got-weird/
- Active prototype: https://atlasfortutors.com/arcade/tomorrow-got-weird-proto/
- Development Interstice: https://atlasfortutors.com/arcade/tomorrow-got-weird-proto/?dev=interstice
- Direct City development route in source: https://atlasfortutors.com/arcade/tomorrow-got-weird-proto/?dev=city

**Known routing issue:** The founder reported that the direct City URL opened the Clinic instead. A cache-busted explicit index.html URL was suggested, but no successful live verification is recorded. Source currently parses devDestination, treats both interstice/city as devCrossroads, and branches to showCity() for city in init. This confirms intended source routing, not deployment or the actual browser result. Do not assert that it is fixed, or blame caching as an established cause. At the next implementation session, inspect the deployed response/redirects, actual browser URL and startup errors as needed, then correct the demonstrated cause. Existing Interstice-left route remains the known development alternative, subject to normal live deployment checks. Dev flags are not security boundaries.

## 5. Human Evolution Clinic

Two humans enter a place where they can become almost anything, and discover whether becoming extraordinary is really what they want.

Each traveller chooses an extraordinary enhancement, imagines the future it promises, discovers its associated consequence and independently authorises or refuses the transformation. The Intelligence selects compatible consequences from authored content. Both travellers share every revelation, explore the implications together and experience a joint resolution shaped by their individual decisions.

The emotional arc is **curiosity → wonder → desire → anticipation → surprise → reconsideration → commitment → payoff**.

### Encounter flow

| Beat | Experience and action |
| --- | --- |
| Arrival | The Intelligence welcomes both humans to extraordinary engineered evolution. Each may choose a transformation for assessment, with final permission determining whether it proceeds. |
| Discovery | Present a small curated random menu from the enhancement bank. Starting point: four shared options. Each traveller chooses freely, including the possibility of identical selections. Clearly show who owns each choice. |
| Investment | Invite concrete imagined uses: “Imagine waking up tomorrow with this ability. What's the first thing you would do?” The travellers react, compare and explore. Ready for analysis? appears in a quieter style after the question's narration (or its skip/mute/fallback) and a provisional three-second pause. No mandatory conversation length. |
| Transformation analysis | A brief clinic event builds anticipation and detects associated effects. A vivid projection may be useful if it enriches the moment. |
| First revelation | Reveal the first traveller's compatible side effect as a dramatic event. Keep the enhancement visible. Both humans have time to react and continue at their own pace. |
| Second revelation | Give the second traveller's effect its own dramatic beat. Keep both effects visible and allow free discussion. A subdued Ready to decide? appears three seconds after the second revelation voice completes or is skipped/unavailable; the travellers decide when authorisation begins. |
| Deliberation and authorisation | The pair freely explores the implications, asks questions, gives advice and discovers possible ways to use the enhancements. Each traveller selects ACCEPT or REJECT for their own transformation. Choices remain editable until deliberately confirmed, after both consequences are known. |
| Resolution | Visibly deliver or cancel each transformation. Compact, paired cards show a B1-friendly personal outcome, the ability name and its actual or hypothetical extra effect, without repeating the ability description. The Intelligence acknowledges the pair's combined outcome: both accept, both reject, or either split. Each outcome receives an equally intentional payoff. The disclosed terms govern the transformation. |
| Departure | Preserve results until deliberate Continue your journey. Cards drift apart, heading and button fade; the local Intelligence remains visible alone with discreet audio controls and delivers the farewell. Advance to the separate crossroads after actual audio completion plus 650ms, or on Skip; mute/failure displays the transcript for 6.06s. Reduced motion supported. View results restores unchanged outcomes without replaying the farewell on subsequent departure. |

These are dramatic beats; combine them into the smallest useful number of interaction states. Revelation order, presentation, confirmation controls and pacing are working implementation hypotheses.

The other human matters through their own investment and reactions, questions, advice, imagination and influence. Observe whether both engage with each other's dilemmas and whether their perspectives enrich the experience.

### Content: enhancements and their consequences

The expanded playable bank contains 24 distinct enhancements, each with five authored, compatible effects (120 total). Four unique enhancements per draw; redraw excludes the previous four. Both travellers may choose the same enhancement, but receive different randomly sampled effects in that encounter. Effects are sampled once when analysis begins, without replacement for identical picks, and stay stable through reveal, consent, resolution and result review. Across fresh encounters sampling remains random; repeats across encounters are possible. Editorial audit (1 December 2026): all 24 abilities and 120 effects reviewed; 55 effect texts revised and 65 retained, with three ability headings/promises refined (Still Hour is now Still World, Living Memory explicitly revisits remembered experience rather than changing history, and Perfect Mastery promises mastery). Stable identifiers, draw rules, glyphs and encounter mechanics are unchanged. Prefer revelations that are interesting speculative premises in their own right: coherent consequences, emotional ambiguity, humour, unexpected benefits, social implications and genuine trade-offs rather than routine penalties or restrictions already implied by the promise. The revised bank awaits representative learner playtesting and repeat-tutor exposure.

- **Desire:** Enhancements are extraordinary, immediately desirable, concrete and easy to understand. Specificity gives each ability its distinctive identity.
- **The wish's shadow:** Consequences emerge coherently from the enhancement and recontextualise its promise. Both accepting and declining should be credible choices. Explore humour, identity, relationships, ambition, freedom, memory and joy.
- **Imaginative reasoning:** Clear fictional rules support clever applications, unexpected interpretations and legitimate workarounds.
- **Varied draws:** Curate diversity, compatibility, accessibility and competing appeal. Consider the particular attraction of language fluency for English learners. Provide a comfortable way to pass or choose another suitable option.
- **Dramatic specificity:** Brief concrete scenes and purposeful feedback make the revelations and endings land.
- **Stable encounter state:** Record sampled options, selected effects and explicit decisions using stable content identifiers at the relevant transitions. Preserve established content through replay and navigation. Define refresh and recovery behaviour deliberately. Validate all supported combinations and outcomes.

Illustrative drafts for editorial development:
- **Second Chance:** Once a day, go back one hour. Each use costs a random childhood memory.
- **Perfect Mastery:** Master a skill in seven days. You can no longer enjoy performing a skill mastered using the enhancement.
- **Dream Architect:** Explore a world of your choosing every night. Dream experiences become as emotionally significant as waking life.
- **Living Memory:** Revisit moments of your past. Each revisit changes a small detail of the original memory.

### Integrated clinic transmissions · 30 November 2026

The eleven selected recordings live in `assets/clinic/`. The scripts below are the authored transcript text used by the prototype.

| File | Trigger / script |
| --- | --- |
| clinic-01-arrival.wav | After arrival dissolve. “Ah, two humans! Wonderful. Welcome to the Human Evolution Clinic. Evolution took millions of years to get you here. Let's see what we can do in the next few minutes.” |
| clinic-02-discovery.wav | Discover button. “Choose one ability each. Think big. You're not here for a haircut.” |
| clinic-03-investment.wav | Confirm both selections. “Imagine waking up tomorrow with your new ability. What's the very first thing you would do?” |
| clinic-04-analysis.wav | Lock selections. “Excellent. Let's take a closer look. Oh... that's interesting.” |
| clinic-05-revelation.wav | Reveal first effect. “Well, your new ability comes with a little something extra. Take a look.” |
| clinic-06-revelation.wav | Reveal second effect. “Now... let's see what we've found for you.” Emphasise “you”. |
| clinic-07-authorisation.wav | After deliberate Ready to decide? action following the reflection pause. “You know what you'll gain. You know what else will change. Would you still like to go ahead?” |
| clinic-08a-both-accept.wav | Both accept. “Wonderful! Two extraordinary humans. Tomorrow should be fun.” |
| clinic-08b-both-reject.wav | Both decline; selected 9:12 pm take. “Two humans, offered extraordinary abilities... and neither wishes to change. How fascinating.” |
| clinic-08c-split.wav | Either mixed outcome. “Two humans. Two very different decisions. I could study your species forever.” |
| clinic-09-farewell.wav | Deliberate clinic departure, after cards fade. “Safe travels, you two. Do try to come back in one piece.” (6.06s original recording.) |

Arrival recipe: begin media preparation at portal crossing, hold a separate location/year/destination title card, mount the scene behind it, allow a bounded wait for media readiness, dissolve into the environment, then start the local welcome. Preload upcoming transmissions, use actual playback events for narration-led transitions, retain skip/replay, mute and transcript fallback. Stop obsolete narration on transitions. The arrival and analysis beats expose their next action when the narration completes or is skipped/unavailable; conversational beats stay interactive. The second disclosure is followed by an unhurried reflection beat. Three seconds after the second revelation narration ends (or is skipped, muted or unavailable), a subdued Ready to decide? action becomes available. Only a deliberate press begins the existing authorisation narration, and its completion unlocks both travellers' decisions. Replaying the second revelation before the action appears restarts the pause; after availability it does not revoke the action.

Presentation: individually framed violet-glass cards, cyan and orchid traveller identities, open central axis for the Intelligence, legible centred prompts, warm amber for newly disclosed effects, compact pill controls. Ending cards clarify whether the transformation is active or declined, with equal respect for both decisions. The clinic currently leads to the separate Interstice. Normal journey onward dispatch remains unfinished; the City is reachable in development mode only. The proposed new local exploration payoff described above is not yet implemented.

All eleven audio assets and the full state-driven encounter are integrated in the prototype. Browser playback, responsive composition, shared-call audio and two-person playtesting remain validation work; simulated state checks do not establish those outcomes.

### Playtest focus

Observe genuine desire, spontaneous reactions to each revelation, reciprocal questions and advice, creative reasoning, meaningful decisions, shared enjoyment and willingness to travel onward. Record actual pacing, comprehension, screen-share usability and the returning tutor's experience. Improve content and staging in response to observed friction; introduce further interaction structure when it earns its place.

### 6.2 Current playable implementation — verified source snapshot

The first humanity-test implementation was committed as 45eeccd2b22091437696f485d62663528b5d33b3, replacing the City prediction experiment. Latest main source inspected for this record (index.html blob 154bbe04dbd5a65e6be526e60d169f16618aabb2) also contains a compact welcome-only visual refinement and the direct development route. No new game code is changed by this documentation update.

| State | Current source behaviour | Intended refinement |
| --- | --- | --- |
| Welcome | Compact single sentence: “Welcome to Singapore, 2184. Before you enter the city, I must determine whether you are organic.” Separate Begin button. | Match approved welcome concept; final voiced orientation and transcript controls when recordings exist. |
| Rules | Explains no compulsory work, rogue AI infiltration, six independent answers, free discussion, fictional classification and admission regardless of result; Start assessment and Back. | Settle precise narrative ordering, simplify spoken and visible instructions without hiding essential rules. |
| Question | One authored title/prompt, three options; Traveller 1 and 2 selectors, ownership markers, top progress. Active traveller's answer can be changed. Both answers required before Next; manual transition. | Refine composition, avoid duplicated progress/copy and giant panels, improve authored questions and voice playback. |
| Assessment | Individual percentages computed from explicit answers and displayed in separate SVG rings with humorous descriptors; text welcomes both. | Give the reveal more cinematic anticipation, elegance, visual differentiation and memorable classifications. No fake listening or real assessment. |
| Exit | Return to the Interstice clears the City run. | Replace the current abrupt exit with real access to the City local experiences, then navigation between them or to the hub. |

Code details: CITY_QUESTIONS contains twelve provisional question tuples (ID, title, prompt, three answer strings, three numeric comedy weights). createCityRun samples two questions independently from each of H, C and A groups without replacement, six total, group order H → C → A. run.answers stores two selections per question. cityChoose records an explicit option index for the active traveller; cityAdvance refuses progression until both selections exist. Each round resets active selection to Traveller 1; same answer is allowed. cityAssess uses rounded arithmetic mean of the six selected authored weights per traveller. Current bands: at least 85 “Almost certainly human”, at least 65 “Probably human”, at least 45 “Inconclusive”, otherwise “Suspiciously synthetic”. These are fictional scores, not calibrated probabilities. Values, thresholds, descriptors and six-question count are test defaults, not final requirements. In-encounter selections and result are stable; replay/re-enter creates a new run. No separate voice, room, learner-unlock or cross-world gift system exists.

Current question inventory: H01 midnight decision; H02 familiar song; H03 forgotten object; H04 empty afternoon; C01 wrong person; C02 ordinary treasure; C03 expensive memory; C04 familiar place; A01 apologetic machine; A02 unnecessary button; A03 perfect prediction; A04 impossible souvenir. The exact authored prompts/options/weights live in source; they are not approved recording scripts. Earlier 200 simulated runs checked sampling, guarded progression and bounded scoring; inline script parsed and committed blob was verified for the first pass. These checks are not a browser test or evidence of conversation quality. Latest source inspection confirms the present structure, not live deployment or complete regression testing.

A larger, excellent question bank and a recorded voice clip for each final question are desired for the major sequence, so the experience is an encounter with the Intelligence rather than reading a deck. This is significant editorial/audio work. Prove the question shape and UI with the present small bank first, then expand and record. No final bank size or final scripts are agreed. Avoid authoring hundreds of questions before confirming that the selections and reveal actually produce good conversation.

### 6.4 Visual target and actual interface

The approved concept family established a much stronger visual target than the first CSS layout. Four materially distinct mockups: arrival/welcome, question selection, diagnostic result, and local destination selection. The result and admission screens should feel especially memorable and premium, as a system designed in 2184, not an ordinary score table.

- Full-bleed environment, host visibly on the left, lower or centre/right floating interface with as much city visible as possible. A refined top-left Perfect City identity with small Humanity Test / Singapore 2184 metadata and botanical emblem. Top-right compact progress/audio utilities where useful; bottom-left discreet Arcade return (not mandatory to share Clinic's placement).
- Champagne gold, warm translucent glass, restrained cyan contrast, off-white typography, elegant original SVG ornamentation, thin borders, subtle glows, deliberate spacing and unobtrusive controls. Preserve the composition and character's eye contact.
- Welcome: airy short glass capsule with botanical mark and restrained gold Begin pill. Latest source uses a shorter welcome line, a more translucent wide rounded capsule, lighter CTA with SVG chevron and local Arcade-return styling. Browser comparison with the concept is still required.
- Questions: one clear question and one row of three compact options; switch Traveller 1 / Traveller 2 and record each answer, labelled and visibly marked. No duplicate option panels. Keep selected/complete state clear even without colour. Avoid clutter from repeated title/question counts or constantly visible nonessential dialogue. Retain essential prompt text even when voiced.
- Result: two distinct elegant, luminous, readable percentage displays; the current SVG rings are the initial interpretation. A more dramatic but brief diagnostic reveal, subtle orbital/botanical detail, restrained animation and concise witty descriptors are the target, not yet validated.
- Admission: four appealing place choices with compact visually differentiated destination cards or equivalent objects, clear descriptions and entry action; not a heavy menu covering the terrace. This state is a concept only, not implemented.
- Audio controls: compact original SVGs for applicable replay, skip/play, mute and transcript. Use established Clinic playback behaviour where sensible. Do not display inert controls for unrecorded City audio. Text-first is temporary, not final visual density. Verify focus, hit sizes, screen-share compression, muted operation, small viewports and reduced motion.
- Current CSS is local to the City; don't extract a common theme or redesign Clinic yet. The same one-row/two-owner approach may benefit Clinic later, after proving it here. A future Clinic background refresh was mentioned but is explicitly deferred. Do not undo accepted Clinic pacing/content or art while working on City.

### 6.5 Environment and animation production

Previous City environment: the seated opaque-veiled host with a panoramic botanical city, waterfall and vegetation. The founder subscribed to Grok after repeated lower-cost Flow attempts showed spatial instability, and reported a successful previous 15-second seamless 1080p-upscaled loop: locked scene, natural blinks and eye contact, flowing waterfalls/clouds and gentle leaves/flowers/veil motion. The founder saw a substantial improvement in game. These are owner observations; exact source encoding, seam and resolution have not been independently decoded for this record. The inspected code references assets/perfect-city/perfect-city.png and assets/perfect-city/perfect-city.mp4. No claim that a newly generated replacement is already committed.

**Preferred new artwork:** extracted from the image-generated UI exploration: much more photorealistic Singapore, recognisable evolved Marina Bay Sands/Supertrees, sophisticated skyline and architecture, closer intimate seated host, warm golden-hour grading, terrace flowers, waterfalls, clouds and an existing futuristic aircraft. The founder preferred this to the original garden-heavy background. A subsequent clean concept restored an opaque mouth-concealing veil and considered removing/refining the disconnected golden temple line. The host should look like an elegant representative, not a royal figure. No mandated red veil; that was a typo corrected by the founder. Mouth must remain fully concealed because prerecorded speech has no lip-sync. Keep natural eyes and fabric, no changes to facial identity, no distracting headgear. The latest clean veiled concept was accepted for animation experimentation; founder was generating its loop when this conversation ended. Integration is pending explicit review of the actual generated video and corresponding still.

Grok is the current chosen video tool because the founder obtained a much better stable result. This supersedes old historical advice that Google Flow remained primary/no additional subscription was planned. Use Grok when it demonstrably serves quality; no assumption that every generation will be successful, every room needs video, or subscription terms/1080 generation capability are guaranteed. Review actual assets and cost before further purchase/renewal.

### 6.6 City local experiences — concept candidates, not locked content

The four places illustrated in the admission mockup are provisional creative candidates. The names, exact scenes, questions and navigation may change after review. No image/video assets, room logic, audio or content bank for them is established here.

| Candidate | Experience territory | Illustrative conversation starters (drafts, not final) |
| --- | --- | --- |
| The Celestial Table | Dining above the clouds; extraordinary cuisine, guests, cultural rituals and memories | If tonight's dinner could happen anywhere or any time, where would you choose? Which dish from your century should survive forever? Who would make this dinner unforgettable? |
| Cinema Beyond Reality | Immersive story worlds, imagination and Personal Lore | If your life were a film, what would it be called? Who would play you? Which moment deserves a scene? What kind of impossible film would you want to experience? |
| The Abyssal Observatory | Underwater wonder, deep-ocean mystery, discovery and environmental imagination | What would you most want to discover beneath the ocean? Would you rather explore an unknown sea or an unknown planet? What would you preserve if the ocean could speak? |
| The Orbital Lounge | Quiet retreat above Earth; distance, perspective, human future, travel and wonder | What would you miss first if you lived above Earth? What human achievement would you show an alien visitor? Which place would you look for from up here? |

These examples are editorial suggestions for future development, not approved scripts. A strong room should feel like a mini-experience in its own right, with a genuinely beautiful environment and a compact unobtrusive question/navigation surface. Begin with one complete room, prove the entry/exit and conversational rhythm, then produce the remaining three in the same local architecture if worthwhile. No need for a bespoke cinematic arc, mandatory voice or heavy gameplay in each. A simple room-to-room selector is preferable to replaying the entire humanity test just to choose another experience. The exact visual metaphor (local map, passes, doors, destination selector) is an open UX decision.

## Historical Interstice production and two-door journey checkpoint · 1–2 December 2026


Prototype-only visual shortcut: `?dev=interstice` opens the crossroads directly without completing the clinic, loading the portal video, registering gameplay analytics or writing learner progress. No synthetic results; View results is hidden. Use the normal game URL to return to the launch; the direct preview has no visible development controls. This is a public prototype preview flag, not an authentication mechanism.

The learner discovers the world; the returning tutor discovers another human, new content combinations and unexpected interpretations. Design memorable situations that remain interesting with familiar rules.

**Two mysterious doors.** Between completed destinations, present two randomly selected, unvisited futures with intriguing short teasers. The travellers choose together. With one eligible future remaining, offer that one; with all visited, conclude the journey. These are working journey defaults. Development order is independent of journey order.

Each destination provides a distinctive interaction and emotional experience. Within destinations, use curated random content and coherent, state-dependent Intelligence reactions. Preserve sampled choices and consequences throughout an encounter. Prioritise human variation and exceptional content quality.

Exact journey length, revisit/reset behaviour, learner-specific progress and cross-destination continuity are future design decisions. The two-door journey follows the proof of a distinct second destination. Perfect City is the next destination to develop, not a fixed second stop. The Living Hotel experiment is retired from the active prototype. Its prior implementation is recoverable from Git at commit 5033dd9fb3961d2dd540d9ad222eae5fb304a428 (`arcade/tomorrow-got-weird-proto/index.html`). Concept to retain for later evaluation: a living building communicates through its shifting corridors; travellers cooperate to find the exit, then decide how to respond to its emotional request. No commitment to develop it. The clinic currently leads to the Interstice: a standalone, contemplative threshold between worlds (separate scene from the clinic; clinic media paused). On 1 December 2026 the founder rejected the earlier star-filled composition after repeated Flow generations exhibited whole-scene spatial instability. The replacement art is a restrained, photorealistic twilight lake with two close, front-facing monumental stone gateways, cyan and violet inner light patterns, distant mountains and soft clouds. The approved direction is cinematic liminal realism rather than saturated cosmic spectacle. The matching 1672 × 941 still at `assets/interstice/interstice.png` and video at `assets/interstice/interstice.mp4` are stored together (asset commit e26b34a4e75b35f5416517f58f354c65360685fb). The still's committed blob matches the inspected local image. The founder reports the latest video is the closest result so far, with energy quietening near the end; exact committed video metadata and motion have not been independently decoded. Playback is provisionally slowed to 0.5× without altering the source video, following the founder's browser observation that gateway movement remains too rapid at 0.8×. Slower playback changes the pace but does not correct a discontinuous loop boundary. All question teasers remain HTML text, with native buttons registered to the narrower gateway openings, restrained, game-local typography (a clean uppercase tinted WHAT IF kicker and medium-weight geometric sans-serif question using the gateway-local Avenir Next / Bahnschrift / Century Gothic / Trebuchet MS stack with the existing game font fallback, near-white gateway-matched question lettering and softened luminous text shadows (system fonts only; exact face depends on platform; validate screen-share legibility). The handwritten trial was retired after visual review because it leaned too far toward fantasy, with the whole gateway serving as the interactive invitation; redundant action inscriptions and arrows removed following founder visual review. Stronger light feedback communicates hover and selection; evaluate discoverability in playtesting before adding a separate action label), a localized translucent contrast treatment inside each opening, and distinct hover, keyboard focus and selection illumination. The scene uses a shared native-aspect-ratio media/button coordinate plane; portrait uses a blended still extension with an enlarged landscape plane to keep both gates readable. The still remains visible until playback begins and on reduced motion or media failure. Playback starts only in the Interstice and pauses on departure, page hide or hidden document; the direct preview uses the same lifecycle without gameplay persistence or analytics. The Interstice arrival establishes the environment before the interface: await decoded still artwork or a ready ambient video frame, fade the scene in, reveal an enormous bold title over the landscape at 0.7 s, begin its dissolve at 2.9 s and remove it visually at 3.9 s. Hold the bare animated landscape until the left question at 6.0 s; the right question follows at 8.8 s, then journey utilities appear and both choices unlock at 9.45 s. The quiet Arcade return fades in separately at 11.45 s, without delaying passage selection. These times are relative to artwork readiness. Prototype the full suspense sequence on each visit, as requested; assess repeated-use pacing in actual playtesting. The title remains available as an accessible region name. Both gateway structures and ambient energy are visible throughout; only the interactive overlays arrive in sequence. Both choices remain inert until the second question has finished fading in, then become available together. Left-first ordering is provisional; reconsider reveal-order bias when multiple eligible destinations are randomised. Reduced motion omits the cinematic delay and animations, presenting both choices and navigation immediately after artwork readiness without the temporary visual title. A five-second media readiness deadline preserves navigation if media is unavailable; cancel obsolete reveals on departure. Dedicated portrait artwork remains deferred. The founder's desktop screenshot confirmed the previous text was heavy and the subtitle crowded the gateway lintels. The interface was revised without changing the artwork, ambient speed, gateway coordinates, question meaning or preview-only behaviour. The revised appearance, mobile/ultrawide fit, speed and loop seam still require live browser validation. The Interstice itself remains free of visible development copy. The left teaser (“What if nothing ever went wrong?”) opens the development-only Perfect City encounter through the established accelerated wormhole and location/year/destination title card. Singapore, 2184, Perfect City are the current prototype metadata. The playable City returns to the Interstice; revisiting its preview doorway starts a fresh experiment. Normal journey eligibility remains unchanged. The wormhole is purely visual, without a transit caption. Development-only copy and controls must stay out of the intended player-facing presentation; record incomplete work in the design record instead. The right teaser remains a longevity illustration, not a committed destination, and only highlights on selection. The ordinary journey retains its previous preview-only behaviour, result review and end controls. Development travel does not start analytics, modify learner persistence, or mark another destination completed. The clinic is still the only destination in the normal playable journey; Perfect City is available through the development preview. The Interstice is a recurring named place between tomorrows, not a destination or an additional game mechanic. The scene heading reads “Interstice” (the place is still called the Interstice in prose) as a large, bold, temporary cinematic title centred over the existing landscape, not on a separate black card. The enlarged single-word title is presented with a 38%-opacity black scrim already present from the first visible scene frame. The title fades in independently, then the title and scrim dissolve together. Both dissolve entirely before the passage questions appear, leaving the unfiltered landscape and gateways as the main visual focus. Reduced motion omits the entire title layer. The redundant “Choose your next passage” instruction is removed; the questions and responsive gateway illumination communicate choice in tutor-led play. Reassess discoverability in learner playtesting. No per-gateway action label is added. Keep the orientation brief; a future authored Intelligence introduction may establish the place on its first visit, with the existing standards for skippable, replayable audio and equivalent text. No narration asset or browser speech synthesis is introduced here. Animate only what is already in the master image: both distinct gateway light textures, broad shallow water waves and reflections, and existing cloud movement. The master must depict the intended perpetual state; avoid instructions that introduce new effects or an event arc. Maintain stationary camera and gateway geometry. Google Flow remains the primary animation tool based on the replacement Interstice and provisional Perfect City experiments; no additional subscription is committed. Do not reopen the media search without a demonstrated production need. The travellers can view their results again or end the journey. The playable journey currently has one destination. Do not present mock doors as working choices. Once eligible destinations exist, connect the doors to actual portal crossings and retain location/year/destination as the reveal.

### Historical experiment — competitive social prediction · 2 December 2026

**Decision status:** Selected for the next playable experiment after two rounds of four independent written audits and founder/design discussion. The direction is agreed; the concrete round count, scoring, reward pairs, wording and interaction defaults below are provisional test decisions, not validated rules. The implementation checkpoint below records the subsequent text-first build; representative two-person playtesting remains outstanding.

**Setting:** Singapore, 2184. A genuinely optimistic, post-scarcity garden civilisation. Material needs are met; people still choose to create, explore, study, practise skills and form relationships. The travellers meet a composed, elegant, subtly playful manifestation of the Intelligence on an elevated garden terrace. Preserve the accepted scene direction: seated veiled host on the left, panoramic gardens, monumental architecture and waterfalls, with the active interface primarily in the available centre/right space. Retain the veil and existing artwork direction; do not commission another scene or character animation to support the initial experiment. Confirm actual media paths and availability in the repository before integration. The city is not secretly dystopian and does not require the visitors to repair it.

**Central fantasy:** Discover an extraordinary future and discover how well you understand the human beside you. Where the Clinic explores what each person would become, Perfect City explores what each person expects of the other.

**Emotional arc:** wonder → connection → playful rivalry → surprise and discovery → suspense → prize revelation → temptation → decision → payoff.

#### Encounter and rules

| Beat | Experience and action |
| --- | --- |
| Arrival | Use the established portal and cinematic arrival, then the terrace. The Intelligence briefly introduces a world without compulsory work. |
| Personal discovery | One short, open invitation to discuss present interests and what each would do with genuine freedom. Both answer; leave room for natural follow-up. No mandatory biography questionnaire or recorded personal data. |
| Challenge | The Intelligence invites them to a friendly prediction contest and promises an extraordinary prize for one traveller. Explain the rules **before** scoring begins. Conceal the nature of the prize, including any citizenship/residency invitation, until the winner is known. The contest must not depend on wanting a particular reward. |
| Six alternating rounds | Present one concrete scenario and three numbered, comparably attractive choices. One traveller answers; the other predicts. Both commit mentally and reveal their numbers simultaneously on a spoken count of three (fingers or spoken numbers), then the screen operator records both. Compare and reveal the result. Award one point to the predictor for a match; no point for a miss. Let the humans explore their reasons and reactions before a deliberate Next. Alternate roles; each predicts three times. |
| Selection | Highest prediction score wins; an openly equal-chance draw resolves a tie. Show why the result occurred. This is a provisional direct-scoring baseline, not a settled rejection of weighted chance. |
| Prize | Reveal the winner's previously concealed extraordinary prize. A future residency is one possible fictional prize, not the universal premise or an immediate departure. |
| Mystery alternative | Present a sealed reward that both travellers could receive instead. The companion chooses one of three offered questions about it; the Intelligence supplies a truthful pre-authored clue. The winner chooses the known prize or the unknown shared reward after unrestricted discussion. |
| Resolution | Reveal the actual outcome and what the unchosen alternative was. Respect either decision; never imply generosity is the correct answer. Both return to the Interstice. No promise of implemented return travel, real abilities, persistent gifts or cross-world inventory. |

**Shared-screen commitment:** This is a human social protocol, not a private digital input system. The interface displays the same options to both players. Reveal both numbers together *before* entering either on screen. Spoken numbers are an accessible alternative to gestures; no camera analysis or speech recognition. The game trusts the pair's reported commitments, cannot prevent revision or cheating and cannot independently verify who clicked. For a misunderstanding or ambiguous reveal, void the attempt and replace it with an unused question for the same roles if available; never silently award a point. A pass has no score or personal judgement; use a replacement where possible, otherwise exclude the corresponding opposing prediction opportunity from scoring or restart the small round set by agreement. Prototype ordinary honest play first. Do not build phone joining, accounts, private inputs, timers or anti-cheat systems. If the social protocol proves unreliable, revisit the mechanic.

**Scoring:** Compare only recorded answer and prediction identifiers. Keep individual scores legible without a persistent dominant scoreboard. No personality evaluation, judgement of speaking quality or fictional claim to have heard the conversation. Equal completed scoring opportunities; deliberate confirmation locks the recorded pair and applies the score once. Preserve sampled questions, scores, winner, prize and clue across in-encounter rerenders/replays. If no scoring opportunities are completed, the game cannot claim a competitive winner; offer an explicit equal-chance draw or leave. Do not silently reroll on repeated interactions. Weighted chance (e.g. base petals plus correct predictions) is a comparator if direct scoring feels too predictable or socially uneven; do not implement both modes by default.

**Conversation:** The predictor has a reason to listen throughout, even though neither spoken answer is processed by software. A match invites “How did you know?”; a miss invites “Why did you choose that?” These are natural opportunities, not mandatory speaking tasks. Wrong guesses should be as socially rewarding as correct guesses. The Intelligence responds only to observable state, not the contents of the explanation. The actual question/options remain available while the humans talk. No timed answer or automatic advance.

#### Initial question bank — prototype drafts

Draw two different questions from each stage without replacement (six total); alternate ownership across all six. Each traveller predicts once in each stage. All choices are defensible; none should be the obvious virtuous or correct answer. The optional conversational tail is for human discussion after the reveal, not a required second response. Keep the option numbers stable from commitment through confirmation.

| ID | Question | 1 | 2 | 3 | Optional conversational tail |
| --- | --- | --- | --- | --- | --- |
| P01 | Every home here can have one completely unnecessary luxury. Which would you choose? | A cinema that films your dreams | A room with any view on Earth | A kitchen that invents new flavours | What would you try first? |
| P02 | We can build you a tiny robot with one unusual talent. Which would you want? | Find lost things anywhere | Create music for your mood | Invent a new joke every morning | When would it be most useful? |
| P03 | You can open one very unusual attraction for the city. Which would you choose? | A library of impossible stories | A playground for adults | A restaurant in the clouds | What would make people come back? |
| P04 | Every citizen gets one hour a week with a machine that can do anything artistic. What would you make? | A film set in an imaginary world | Music nobody has heard before | A sculpture that changes with the weather | Describe your first creation. |
| F01 | You can master one skill overnight. Which would you choose? | Play any musical instrument | Speak every human language | Design extraordinary buildings | What would you do with it tomorrow? |
| F02 | You may spend a month in one of these worlds. Which calls to you? | Earth before humans | A city beneath the ocean | A civilisation on another planet | What would you most want to discover? |
| F03 | Our city can give you an extraordinary home. Where would you live? | A forest high above the city | A house that travels across the sea | A small home beside a lively public square | What would an ordinary morning be like? |
| F04 | Imagine having a year entirely free from obligations. Which adventure would you choose? | Learn an unusual craft | Explore the world with no itinerary | Make something nobody has made before | What would be your first step? |
| V01 | We can recreate one kind of place from your life or imagination. Which would you visit first? | Somewhere you miss | Somewhere you never got to visit | Somewhere that never existed | What would you want to find there? |
| V02 | You can invite three extraordinary guests to dinner. Which group would you choose? | People from history | People from your future | Fictional characters | Who would be at the table? |
| V03 | You can keep one experience in your life forever, without it ever becoming boring. What kind? | Discovering a new place | Making something with your own hands | Spending time with someone important | What makes that experience special? |
| V04 | The city offers you a year of extraordinary freedom. What would you protect most? | Time to be alone | Time to explore unfamiliar things | Time to share experiences with others | How would you use that freedom? |

Stages: P = playful imagination; F = extraordinary future possibilities; V = values and personal meaning. The opening discussion creates context for predictions; the first choices need not depend on autobiographical disclosure. Fictional answers are equally valid. Read all prompts aloud with B1 learners; remove or revise obvious options, repetitive concepts and awkward disclosures based on actual reactions. This is a small content seed, not a final bank or recording script. Expand only after the interaction earns it.

#### Initial finale — two authored paired scenarios

Sample one complete prize/box pair per encounter, concealed until its relevant reveal. Pairing is deliberate: prevent arbitrary combinations in which one option obviously dominates. These examples are test hypotheses and need not be the final prizes. Unlike the Clinic, a reward need not have a hidden adverse effect. Mystery alone creates uncertainty.

| Pair | Known prize for winner | Sealed shared alternative |
| --- | --- | --- |
| A | **A Year in 2184:** a fictional invitation to spend one year in Singapore, with no time passing in the traveller's original century. | **The World Key:** each traveller can enter a different extraordinary simulated landscape for one hour every day, then return exactly where they left. |
| B | **The Impossible Studio:** a private creative space that brings any imagined film, artwork or environment to life for the winner to explore. | **The Thousand Tables:** each traveller can experience one dinner each month in any place or period they imagine, with simulated surroundings and guests. |

Each pair has three companion questions with answers derived from the fixed authored reward, never from spoken information:

| Question | Pair A — World Key | Pair B — Thousand Tables |
| --- | --- | --- |
| Can we both use it? | Yes. Independently, wherever you live. | Yes. Each of you has your own invitation. |
| Is it something we can use more than once? | Every day, for one hour. | Once a month. |
| Is it for creating, exploring or something else? | Exploring places you could never otherwise visit. | Sharing an extraordinary meal in another time or place. |

The companion's clue appears to both; no claim of secret information. The unselected traveller is free to advise, speculate or disagree, but the winner owns the final decision. The known prize, its conditions, and any clue remain visible during discussion. Reveal the exact box contents after the decision even if the winner keeps the prize. Provide a brief specific fictional outcome and equally intentional farewell for either choice. A baseline reward or first-refusal exchange is a comparator if the shared-box structure consistently pressures players into the same answer; do not add consolation systems or adverse costs before observing the problem. If neither reward appeals, allow an unpunished leave-without-prize path rather than forcing acceptance. No real-world outcome is implied.

#### Presentation and production

Reuse the game-local arrival, environment lifecycle, audio utilities, accessible choices, ownership colours and onward navigation where appropriate. One scene and one question surface; retain the host visibly on the left. Clear current role, three numbered options, explicit recording of actual answer and prediction, confirm/reveal, quiet score feedback and manual Next. Show text for all essential information. Use temporary text narration first; record final voiced lines only after playable evidence. Respect reduced motion, mute, touch/keyboard, responsive layout, media failure and repeated input. No new shared engine or structural files justified by this one mechanic. The simultaneous commitment protocol may be useful in other Arcade games; treat it as a design technique, not a mandate for a shared code system.

**Immediate build sequence:** implement the smallest complete City encounter in the existing isolated prototype, initially reachable through the development Interstice doorway; preserve the Clinic and public original. Check exact current assets and source before changing code. Establish the question bank, one truthful outcome per recorded choice and deterministic state transitions except sampling/tie-break. Verify role balance, all scoring combinations, ties, pass/void, prize/box/decline branches, clue gating, restart, muted/reduced-motion operation and departure. Keep normal journey completion/analytics semantics unchanged until a second playable destination is validated and actual gateway eligibility is implemented.

**Playtest questions:** Do both humans understand and carry out simultaneous commitment without tutor intervention? Does the reveal cause spontaneous questions, laughter and surprise? Does direct scoring feel fair between tutor and learner? Do familiar and unfamiliar pairs both enjoy it? Is the mystery prize compelling without prior knowledge? Does the box create meaningful deliberation rather than a predictable generosity test? Does either player feel excluded after selection? Does the encounter remain enjoyable with familiar questions? Check actual duration and B1 comprehension; six rounds is a starting point, not a target at all costs. Do not infer human validation from code tests or written audits.

#### Audit disposition and portfolio

Two rounds of four independent written audits explored creative projects, civic intervention, historical reconstruction, curation, perfect-day planning, reciprocal gifting, competitive invitations and social prediction. Their convergence on genuine reciprocal attention, honest explicit inputs and meaningful resolution informed the selected experiment; these are design opinions, not evidence of gameplay quality. The prediction mechanic survived comparative discussion because of its straightforward rules, playful miss/hit reveals and production economy. The concealed prize is a later founder refinement. The simultaneous commitment, direct scoring, and companion clue with sealed reward are selected baseline hypotheses for the prototype. Other viable mechanics remain possible material for later destinations: collaborative impossible projects, extraordinary shared-day planning, the living museum/human archive, civic dilemmas, and reciprocal gifts. Do not combine them into Perfect City or pursue another audit before testing the chosen activity.

The Living Hotel remains retired from the active prototype; its historical implementation remains recoverable. Build the wider portfolio around complementary forms of play and emotional experiences: cooperation, investigation, comedy, negotiation, wonder, rivalry and more. Approximately ten destinations is the long-term ambition, not a launch commitment. A destination earns its place through play, not the volume of its content or production.

## Historical production sequence and evidence checkpoint · before the humanity-assessment pivot


Keep the PROTO route, registry ID, game-local code, content and assets, and existing Atlas navigation conventions. Preserve the public original and its saved progress. Reuse the portal, clinic environment, poster and appropriate existing controls. Evaluate any progress-semantic changes deliberately. Introduce shared technical foundations when distinct working destinations establish actual reuse needs; follow repository ownership and README guardrails.

**Original clinic production sequence (implementation substantially complete; human validation outstanding):**

1. Develop the representative enhancement bank. Read entries aloud; test desire, clarity, coherence and interesting trade-offs. Define individual and paired outcomes.
2. Write provisional Intelligence transmissions from the character direction and encounter flow.
3. Build the smallest complete usable clinic with existing environmental assets and visible text. Verify sampling, duplicate selections, ownership, commitment, reveal order, individual decisions, all four paired outcomes, restart and relevant navigation/progress/media paths. A rough walkthrough or table-read is useful for early evaluation.
4. Inspect the running experience at desktop, supported mobile and realistic shared-screen sizes. Check legibility, keyboard/touch, reduced motion, muted operation, failed media, repeated clicks, transitions and recovery.
5. Play with real tutor–learner pairs across varied proficiency and personality, including repeat tutors. Where practical, test a fluent peer pair too. Observe behaviour, conversation, reactions, decisions, actual duration and repeat engagement. Refine the encounter from this evidence.
6. Finalise voice and cinematic polish after the flow and scripts survive play. Verify the original voice preset if available, record matching short clips and validate real shared-call audio.
7. Prove a distinct second destination, then introduce the two-door journey and appropriate game-local dispatch. Expand the portfolio from proven experiences.

**Evidence status:** The Clinic direction was agreed following eight earlier written design reviews and reassessments. Perfect City underwent two further rounds of four written audits; its competitive prediction experiment is implemented behind the development gateway, source and simulated logic verified, not manually browser-validated or playtested. The voiced clinic and separate Interstice are committed. Founder browser walkthroughs have informed refinements; the latest Interstice composition, representative shared-call behaviour and two-person play validation remain outstanding. The implementation checkpoints below preserve earlier scope and verification. Content, voice preset, pacing and interaction defaults are working hypotheses. Source inspection, code verification, deployment, manual validation and actual playtesting are separate checkpoints.

---

---

# Earlier chronological implementation records

The sections below document earlier proposals, decisions and implementation checkpoints. The current direction above is the authority for new work.

## Perfect City — first playable experiment · 2 December 2026

**Implementation commit:** `a41fcc692a886076bda2da10e37668de8bfaa990` (main).

Preview: `https://atlasfortutors.com/arcade/tomorrow-got-weird-proto/?dev=interstice&v=a41fcc6`. Enter the left gateway. Six alternating prediction rounds, twelve initial authored questions, direct score with equal-chance tie-break, separate winner/prize reveal, two paired concealed rewards, companion clue and winner-owned choice, counterfactual disclosure, and return to the Interstice. Pass replaces the current question from unused stage-specific alternatives; if depleted, the paired scoring opportunities are excluded so neither participant gains an additional scored prediction. The selection permits an explicit draw when no scored rounds remain. The prototype records only selected option indices after the human simultaneous reveal; no private device inputs or speech processing. The game does not persist City results across reloads; within an encounter it retains the sampled reward and recorded choices. The initial City has authored on-screen text, no voice recordings. No further artwork, shared engine or new files introduced. Existing game-local assets at `assets/perfect-city/perfect-city.png` and `assets/perfect-city/perfect-city.mp4` returned binary data from repository retrieval; their visual content, decoding and actual motion are not independently verified. City uses a still fallback and muted loop with visibility/reduced-motion handling, existing arrival and development-only navigation. The original public game and the normal Clinic journey/progress semantics remain unchanged; normal journey does not expose City yet.

**Verification:** committed source fetched again from main, exact blob matched, complete inline JavaScript parsed. Isolated game logic checked all 64 six-round hit/miss patterns and 192 associated finale branches, repeat scoring/winner/clue guards, question uniqueness and paired skip behaviour. Mocked DOM/event traversal in reduced motion exercised development startup, gateway, arrival, six rounds, selection, concealed prize, clue-gated box choice and return to Interstice. These are simulated checks, not actual browser or video-call validation. Live deployment, rendered desktop/mobile composition, media playback and actual two-human enjoyment remain unverified. Next: open the preview on a real device and play before expanding content or producing recordings.

---

## Cinematic destination arrival · 30 November 2026

Implementation commit: `29d58d5229dc54bdaa3d9d85e021d5e43de14c6f` on main.

Portal crossing now leads to a separate dark arrival title card: location, prominent year, destination. The card holds for 2.2 seconds before the world opens, with a 420 ms dissolve in normal motion and an immediate reveal after the hold in reduced motion. Both existing prototype destinations use the same game-local presentation. Persistent scene metadata remains visible in the world. The clinic welcome and gameplay are otherwise unchanged.

Verified: JavaScript syntax, static IDs, mock traversal of both arrivals in normal and reduced-motion modes, clinic interaction through a split outcome, onward travel and restart; committed source fetched again from main. Rendered composition, live deployment and real timing remain unverified.

---

## Clinic visual refinement · 30 November 2026

Implementation commit: `dfdfd5d7d7c72ce6db35ffd812d3b0af9c6bc689` on main.

Following the founder's screenshot of the original selection screen, the clinic now uses individual floating enhancement objects, twelve game-local SVG emblems, compact scene metadata and action strips, four cards across on wider screens and two columns on narrower screens, and separated traveller cards in subsequent stages. Selection colours and borders identify individual or shared ownership. The game content and decision rules remain intact. The welcome retains a compact local transmission surface.

Verified: committed source retrieved from main, JavaScript syntax, static IDs, distinct glyph coverage for all twelve entries, unchanged bank, simulated menu/redraw, duplicate picks, stable effects, reveal gating, four endings, progress and restart. Actual rendered layout, viewport fit, visual quality, live deployment and play remain to be checked. The one-screen layout is a design target, not a verified guarantee; smaller viewports may scroll.

---

## First playable clinic · 30 November 2026

**Implementation commit:** `2246985a0f37bfec0f83913722725f245987c35f` on main.

The existing PROTO index now contains the complete first-pass Human Evolution Clinic: welcome, four-option sampled enhancement menu with two independent selections (duplicates allowed), investment, analysis, staggered disclosures, individual acceptance/refusal and a paired resolution. Twelve provisional enhancements with two compatible effects each form the initial bank. Identical selections share their sampled effect. A pre-commit redraw offers four different options and clears both selections; returning from the investment state preserves selections. Effects are sampled at lock-in and remain stable through the encounter. The selection and authorisation controls distinguish the two travellers.

The existing portal, clinic environment, reduced-motion poster and Atlas integrations are retained. The original clinic recordings remain stored as voice references; the new encounter uses provisional visible text. The existing Living Hotel is preserved as an explicitly labelled onward prototype route, with return to the portal also available at the clinic ending. Progress continues to use the existing two-destination registry model; clinic resolution records one covered destination. The two-door journey belongs to the next milestone after proving a distinct second destination. No new files, folders, shared abstractions or public-original changes were required.

**Verified:** Inline JS syntax, unique static markup IDs, referenced IDs, content-bank shape, simulated state traversal of sampled menus, redraw, duplicate and distinct picks, preserved selection on back, stable effects, sequential disclosure and authorisation gating, all four pair outcomes, restart, clinic progress and the existing hotel completion path. The committed source blob was fetched again from main and matched the implementation write. The traversal used a mock DOM and direct state-handler calls, not a rendered browser or actual click-through.

**Outstanding:** Real desktop/mobile rendering, shared-screen readability and interaction, deployment status, actual media performance, session and refresh/recovery behaviour, content quality, dramatic payoff and real two-person play. The first bank, copy and visual treatment are provisional. Refine from observed play before recording new voice clips or developing the next destination.

---

## Post-audit decision record · 30 November 2026

Four independent initial design reviews (ChatGPT, Claude, DeepSeek and Gemini) identified the spar's unresolved ending, tutor–learner fluency/politeness asymmetry, unequal agency, replayability concerns and the need to prove gameplay before further media investment. All four follow-up reassessments recommended removing the spar as the default. This is convergence of design judgement, not four playtests, nor evidence of a measured learning or entertainment outcome.

The follow-ups disagreed on how much interdependence to add:
- ChatGPT: shared transformation, social interdependence, vivid personal investment, staged revelations, independent consent and joint ending.
- Claude: partner-selected/read effects, structured roles and simultaneous decisions.
- DeepSeek: entangled enhancement consequences, information pooling and joint commitment.
- Gemini: staggered revelations, optional package exchange and paired resolution.

Adopt the simplest compelling shared transformation as the initial experiment: game-driven compatible consequences, sequential reveal, independent decisions and joint payoff. Preserve the strong alternative ideas for evidence-led iteration rather than trying to combine every auditor's proposal. Do not infer that unanimity about removing the spar proves the replacement works. Do not reopen another broad design-audit phase before real play.

Wider findings adopted: richer Intelligence character, multiple emotional palettes, clear shared-screen ownership, wish-shadow content, two mysterious doors, human variation on repeat and gameplay-first production. Tutor-facing tools, private-device gameplay, additional clinic rulesets, records/callbacks and other infrastructure are deferred.

### Alternative concepts retained for reference

- Optional exchange of complete enhancement-and-effect packages if both travellers consent. Gemini's suggestion is worth keeping if play reveals a natural need for cross-talk; it may undermine initial attachment or weaken the dilemma, so omit from the baseline.
- A brief reciprocal second opinion if unprompted consultation is consistently absent. No mandatory recommendations or predictions by default.
- Entangled consequences are a promising premise for a distinct future, not a requirement to author a pairwise compatibility matrix for the clinic.
- Partner-chosen effects, compulsory disagreement, simultaneous voting, bargaining/roulette/consolation mechanics, additional allocation restrictions and multiple clinic protocols are not part of the agreed baseline. Competition may belong in a future whose premise genuinely calls for it.

## Implementation baseline · 30 November 2026

The last source inspection on main (30 November 2026, before this documentation update) found the following:
- PROTO index.html immediately discloses the one-recipient rule, asks both travellers to invent and pitch, records an agreed recipient and free-text invention, then presents a fixed synthetic-status/guarantor complication and accept/counter/leave plus reflection. The intermediate November spar design was itself documentation, not implemented gameplay.
- The second implemented destination is The Living Hotel, with two route/gesture puzzles, role swap and a roof choice. Entry, jumpToHotel(), phase routing and session total of two were hardwired. No random enhancement/effect bank or shuffled journey was implemented in that inspected baseline.
- Existing portal crossing, clinic ambient loop/poster, Atlas chrome and audio controls are useful baseline assets. The two clinic recordings conflict with the redesigned sequence: do not play misleading old audio over new copy. Preserve them as references until appropriate replacement. Existing CTA styling is a baseline, not independently verified visual quality.
- Keep the separate PROTO route and registry ID; public original and its saved progress are outside scope. Keep game-specific logic, data and assets game-local. Reuse existing ownership and shared capabilities; no new backend, universal narrative engine, separate-client system or speculative shared abstraction. Introduce reusable shell/dispatch only when actual distinct destinations justify it. Deliberately assess progress compatibility when changing semantics; update root README if structure or responsibility materially changes.

These are historical source observations, not a claim that the deployed experience has been inspected or that the source was re-audited during this documentation change.

---

# Superseded November design record

The following spar-based direction is preserved verbatim in substance for decision history. It is **not** active. In particular, its single-recipient restriction, spar, concession rules, prior replayability assumptions and production sequence are superseded by the post-audit section above.

## Superseded spar-based redesign · 30 November 2026

**Status:** Active working direction; hypotheses to prove, not a final GAME.md or playtest result.  
**Scope:** The isolated PROTO. The public original remains untouched.

> Let the players make tomorrow theirs. Then make tomorrow weird.

## 1. Experience and ambition

Two real humans travel through unpredictable futures orchestrated by the Intelligence. Each destination is a self-contained cinematic conversational mini-adventure, with a distinctive emotional arc, purposeful interaction and a memorable resolution. The game supplies the circumstances, objectives, choices and surprises; the humans supply the creativity, reasoning, humour and conversation. Both tutor and learner are travellers; the tutor may operate the shared screen but is not a narrator or passive referee.

Aim eventually for approximately ten exceptional destinations, not a quota or an immediate build commitment. Cook and prove each individually. The original game is inspiration, not a constraint. Avoid a continuous branching RPG or a disguised discussion worksheet.

## 2. Design recipe

- **Guided creativity, not guided conversation.** One clear objective at a time. Give enough context, concrete choices and constraints to act without requiring the players to invent the interesting part from nothing.
- **Wild but coherent emotional arcs.** Anticipation, desire, surprise, tension, humour, difficult decisions and payoff as appropriate. Where useful, establish personal investment before disrupting the situation. Later events inherit meaning from earlier decisions. Do not make every scenario follow the same mechanic.
- **Varied play.** Competition, cooperation, negotiation, improvisation, judgement and other interactions are available. Both humans must have a meaningful role; the tutor should not have to rescue the interaction with constant follow-up questions.
- **Progressive disclosure.** B1-friendly, short, natural language with sophisticated adult ideas. Before a new mechanic starts, explicitly explain its objective, what each human should say/do, and how it ends. Optional example phrases support rather than script conversation. Never dump all rules and twists at arrival.
- **The Intelligence speaks more often, for shorter durations.** Brief characterful interventions at meaningful action/state transitions, not every minor click and not over active human conversation. Visible instructions and outcomes must remain clear with sound off; retain mute, replay and readable text fallback. Spoken clips must match the redesigned copy.
- **Primary actions must LOOK like primary actions.** Strong visual hierarchy, contrast, generous size, responsive feedback and separation from quiet navigation. Use purposeful in-world labels (LOCK IN, SPAR, COMMENCE SPAR, ACCEPT, REJECT, ENTER THE UNKNOWN, etc.) as appropriate. Copy changes alone are not sufficient. Keep selected states, focus, touch targets and screen-share legibility clear.
- **End at the payoff.** Resolve the central promise, show the result, allow a short Intelligence reaction, then offer departure. No compulsory reflection worksheet, unnecessary twists or prolonged cinematic delays.

## 3. Replayability

The learner might play a few times; the tutor may play a hundred. Protect both people's discovery.

Shuffle the available destinations for each fresh journey, with no repeat within a journey. Development order is not play order; the clinic must not always be first. Keep scenarios independent unless a real dependency earns its place. Each completed destination is a natural stopping point or opportunity to jump onward; exact journey length, skip/replay and recovery behaviour remain to be settled.

Within scenarios, draw small varied selections from substantial authored content pools wherever useful. In the clinic, sample both enhancements and compatible side effects. Randomness must be curated: avoid trivial, contradictory, incoherent or unbalanced combinations and preserve locked choices during an encounter. Human decisions determine authored outcomes. Vary the Intelligence's interventions and routes where that genuinely improves repeated play. The first clinic sequence may remain fixed for proof, but random content alone will not keep the structural reveal surprising to repeat tutors. Do not claim every visit is guaranteed unique.

## 4. The Intelligence and visual direction

**One Intelligence, many manifestations.** A recognisable overarching presence connects the journey; each destination gives it a context-specific form, voice/personality and relationship with the humans. The clinic is clinical and curious; the city could have a warm, unsettling civic Intelligence. Local names and voices are not final. No elaborate lore or live AI system is required. It is an authored third character; do not imply it listens to speech, evaluates arguments or understands unrecorded choices.

**The players are not depicted as fixed protagonists.** Other inhabitants may appear. Use participatory viewpoints, with the Intelligence integrated into the environment rather than a pasted-on generic avatar. Maintain scene-led composition, atmospheric richness, legible controls and purposeful reveal feedback. Preserve the portal fantasy; brief connective narration may acknowledge an outcome without creating a branching campaign. Avoid gratuitous animation and new full-screen art for every click.

## 5. First proving destination: Human Evolution Clinic

Substantially redesign the clinic, retaining useful environmental/portal assets rather than the previous free-invention/pitch-first mechanic.

| Beat | Intended experience |
| --- | --- |
| Arrival | The Intelligence welcomes both travellers and offers extraordinary enhancements. Do not disclose the one-recipient rule yet. |
| Discovery and selection | Sample a small set from a large authored enhancement bank. Each human chooses an enhancement they personally want. Whether both can choose the same enhancement remains open. |
| Investment | Both explain to each other why they chose it and how it could change their lives. Give them room to speak, then lock in the choices. |
| Bombshell | The Intelligence deliberately imposes a new rule: only one human will receive their enhancement. No invented supply shortage or lengthy explanation. A strong SPAR action leads onward. |
| Spar briefing | After SPAR, clearly explain how to play: make your case, challenge each other's reasons, persuade the other human to surrender their enhancement. State how the spar ends before it starts. Optional B1-friendly speaking cues. |
| Spar | Keep both selected enhancements and the objective visible. Both humans participate; protect free conversation and make resolution controls clear. Voluntary concession is the leading resolution hypothesis. No AI judge or English score. |
| Final twist | If a recipient emerges, reveal a randomly selected compatible side effect. Keep their enhancement visible. The other human can react and advise. |
| Final choice | The recipient explains whether they still want the enhancement despite the side effect, then explicitly accepts or rejects. Both outcomes are valid. No need to invent a personal sacrifice or conduct another long negotiation. |
| Resolution | A brief outcome-specific Intelligence response, then departure or onward travel. The spar is the climax; the side effect is the final reversal. |

**Open rule:** no-concession is potentially an entertaining outcome, not a failure, but its exact resolution is not agreed. Before implementing the full flow, settle a clear, reachable end rule (including no-concession and any simultaneous concession). Do not silently impose a timer, declare both lose, make a deadlock button mandatory or introduce AI adjudication. Decide whether a no-winner outcome gets a distinct ending/twist.

### Content quality

Enhancements must be spectacular, highly desirable, strangely specific and immediately understandable. Side effects must be concrete, genuinely consequential and capable of changing the final decision. Use compatibility rules or authored pairings rather than unrestricted combinations. Avoid requiring sensitive personal disclosures.

Illustrative drafts, not final bank entries:
- **Universal Fluency:** You can speak and understand every language in the world.
- **Second Chance:** Once a day, you can go back in time by one hour. Possible side effect: each time, you lose a childhood memory.
- **Perfect Mastery:** You can learn any skill in seven days. Possible side effect: you never enjoy doing that activity again.
- **Eternal Prime:** Your body stays the same age forever.
- **Possible side effect:** You can never tell a lie again, not even a small one.

Illustrative short transmissions: "Choose what you wish to become." / "Tell each other why you chose it." / "Interesting. Only one of you will receive an enhancement. Convince each other." / "Congratulations. There is one small detail I forgot to mention." / "Do you still want it?"

## 6. Next development destination: the city

Replace the existing **Living Hotel** as the planned second development destination with the **Perfect City / Lost City** concept (final title unresolved). Do not delete runtime code as part of this documentation update; replace it when the city is designed and implemented. Development order does not dictate randomised journey order.

The exploratory concept image shows a spectacular apparently utopian future city with a luminous civic Intelligence integrated into its architecture: welcoming on the surface, potentially unsettling beneath. Future artwork should omit the two foreground traveller stand-ins but retain inhabitants. The Intelligence's local role, the humans' role, the underlying weirdness, the actual mechanic, emotional arc, content pools and outcome all need design. The image is a visual exploration, not an approved production asset or playable specification. Aim for an interaction distinct from the clinic.

## 7. Inspected implementation baseline

Source inspected on current main, 30 November 2026:
- The PROTO index.html welcome immediately discloses the single recipient; both travellers invent and pitch upgrades, then agree on one recipient and enter a free-text invention. The fixed complication is synthetic legal status plus companion guarantor, followed by accept/counter/leave and reflection.
- The implemented second destination is The Living Hotel: two authored route/gesture puzzles with role swap, then a roof choice. Entry, jumpToHotel(), phase routing and session progress total of two are hardwired. No shuffled journey or random enhancement/side-effect banks are implemented.
- Existing CTA and small CTA styles and lower-edge action clusters are the source baseline for strengthening primary-action prominence. The founder's experience of the button as too polite is not an independently rendered visual finding.
- Preserve useful portal crossing, clinic ambient loop/poster, audio controls and Atlas chrome where appropriate. Existing two clinic recordings conflict with the new sequence; use new matching clips or clear temporary text states, not old audio against new copy.
- Keep the separate PROTO route and registry ID. The public original and its progress are outside scope. Keep code/data/assets game-local, with no universal engine, new backend, speech recognition or speculative narrative platform. Any change to prototype progress semantics needs a deliberate compatibility decision.

## 8. Prove before expanding

1. Settle remaining clinic rules, selection semantics and the first content bank; define the complete clinic states.
2. Build one complete representative clinic visit. Verify its actual changed paths, including supported spar endings and accept/reject, with bounded risk-based checks.
3. Inspect the running game at realistic desktop/mobile and screen-share sizes, including primary actions, instructions, voice/text, reveal pacing and transition behaviour.
4. Play with real tutor/learner pairs, then repeat with the tutor. Observe whether both invest before the twist, rules are immediately clear, reciprocal conversation occurs, the side effect changes decisions, the ending lands and players want another destination. Refine or change the mechanic when evidence demands it.
5. Design and prove the city as a distinct second destination. Introduce shuffled journey and game-local dispatch as actual needs arise. Expand towards ten only as each earns its place.

**Evidence boundary:** this direction is agreed in discussion but not proven by play. Source has been inspected; deployed rendering, audio and real two-person play have not been independently exercised in this review. This documentation change does not implement gameplay.

---

# Historical design and implementation record (24–28 October 2026)

The material below preserves the earlier evidence trail. It is not current build direction. Where it conflicts with the current post-audit direction (including free invention, fixed complication, Living Hotel sequencing, 25 futures and earlier next steps), the current direction takes precedence. Old verification claims refer to those historical checkpoints only.

## Future-Hopping Experience · Concept & Design Direction

**Date:** 24 October 2026  
**Status:** Working concept — **not** a settled game specification or an instruction to implement every idea below.  
**Owner:** Atlas Arcade Studio  
**Prototype:** `arcade/tomorrow-got-weird-proto/`  
**Public original:** `arcade/tomorrow-got-weird/`

> **Central ambition:** Stop presenting the future as something to read about. Start presenting it as somewhere two people have arrived — and must respond to together.

---

## Living Clinic media and ownership — 28 October 2026

**Experiment:** The exact `clinic-intelligence-loop.mp4` supplied by the founder (10,362,128 bytes, Git blob `0559694de4798510c97136092a9105b872a4add2`) is now presented as a *silent, looping, full-bleed* environmental video behind all Human Evolution Clinic phases. Clinic voice remains separate and audible. The still `bioluminescent_ai_core_atrium.png` is retained as the fallback, poster and reduced-motion backdrop. Video loads only when the Clinic becomes visible, pauses outside that scene and on page hide. The motion is part of the environment, **not** an assertion that the intelligence heard either traveller.

**Game-local asset structure (chosen for future expansion by destination; portal filename updated 30 November 2026):**

```text
arcade/tomorrow-got-weird-proto/
  index.html
  DESIGN_DIRECTION.md
  assets/
    portal/
      portal.mp4
    clinic/
      bioluminescent_ai_core_atrium.png
      clinic-intelligence-loop.mp4
      clinic-welcome.mp3
      clinic-complication.wav
```

No new shared media engine or top-level directory. Existing media bytes were moved unchanged (Git blobs retained), and all runtime URLs were updated together. Future destinations such as Living Hotel can add their own `assets/<destination>/` assets only when genuinely required. The original public `arcade/tomorrow-got-weird/` and its assets are untouched. The root README ownership map does not change.

**Verification distinction:** The user reports a suitable loop generated in Grok and uploaded it to GitHub; the upload and binary size are verified. Browser rendering, smoothness of the actual loop seam, mobile performance, shared-call audio and gameplay experience have **not** been independently validated. Do not claim the game feels alive until playing the deployed experience.

---

## Two-destination prototype — 28 October 2026 · The Living Hotel

**Scope:** Second destination added **inside the existing** `arcade/tomorrow-got-weird-proto/index.html`, with no new engine, routes, folders, services, audio assets or public-game changes. Uses the existing portal video and existing portal crossing animation for the jump out of the Clinic. The first landing and both prerecorded Clinic transmissions remain untouched.

**Source premise:** An original Tomorrow Got Weird scenario in which future buildings are living organisms, and a guest's hotel room has moved overnight. Adapted into a new, distinct two-player escape encounter instead of another speculative question card.

**Why this scenario:** The Clinic uses competing inventions, persuasion and shared consent. The Living Hotel instead tests **cooperative decoding and physical navigation**. Traveller 1 selects a passage while Traveller 2 chooses a nonverbal approach that the building tolerates; they discuss its signals and swap roles for the second passage. The choices are independently recorded in the shared screen UI, evaluated by a small authored rule set, and wrong combinations produce partial feedback. The travellers reach the roof after two successful passages and jointly choose their response to the hotel's request not to be forgotten; three short authored consequences follow.

**Visual:** Game-local CSS illustration of a breathing, luminous organic hotel; subtle motion and a change in breathing when players upset it. This is **not** a Grok animation, image generation output, recorded cinematic scene or polished production art. It is intentionally a functional proof that the second setting feels different.

**Journey:** Clinic arrival → welcome recording → bilateral pitches → shared enhancement → complication recording → second negotiation → one of three Clinic endings → brief repeat of the portal crossing, *without repeating the title-screen intro* → Hotel arrival → two cooperative passages → roof choice → ending → optional return to start portal. No automatic interpretation of actual speech; the environment reacts only to explicit choices.

**Verification done in code:** Inline JS syntax passed, 67 total markup IDs remained unique, and a simulated browser DOM traversed the complete two-world journey, including both real Clinic voice URLs, the short inter-world portal, both puzzles and role swap, wrong answers/partial success, all three hotel endings, the two-destination progress record, restart and existing Arcade chrome. This does **not** establish live browser rendering, audio sharing, accessible mobile layout, deployed state or actual two-person conversational quality.

**Next proving step:** Manually play the whole journey with two people. Measure whether the Hotel's decisions are interesting rather than merely obvious multiple-choice questions. If the puzzles are too simplistic, improve their actual information structure and reciprocal roles rather than investing in moving backgrounds yet. The Clinic's three unvoiced outcomes and the Welcome audio/text parity remain independent unfinished issues.

---

## Earlier audio integration checkpoint — 27 October 2026 · The complication speaks

**Second real asset connected in code:** `arcade/tomorrow-got-weird-proto/audio/clinic-complication.wav` (1,495,724-byte original WAV; Git blob `51d9bbb35c608861ad8c1e87b6ba882cd5c3c4c9`). This is the exact recording uploaded to the original public game's folder and moved into the existing **prototype-owned** `audio/` folder without transcoding or changing the public game's code. WAV is intentionally used for this first playtest; convert to a smaller verified asset later only if measured performance requires it.

The new recording is triggered **only when the travellers select a recipient, enter the agreed invention and click Confirm together**. The existing voice-stage playback controls keep the screen in the same Clinic scene until the recorded disclosure ends. After the audio finishes, the pair can continue into a second discussion and select **Accept the terms**, **Demand a safer deal** or **Walk away**. This interaction records an explicit shared response, not interpreted spoken dialogue. The first welcome recording and both original portal sequences are unchanged.

The displayed optional **scene text** uses the latest user-approved recording script beginning *Ah, a wonderful choice* and ending *Would you both still like to proceed?* but the actual uploaded audio has **not been independently transcribed or auditioned** during code integration. Check accuracy in the live browser before calling it a verbatim transcript.

**Next gate:** test that welcome → both pitches → recipient/invention agreement → spoken complication → second negotiation runs at a natural pace, including what happens if the WAV cannot play or a video-call partner cannot hear tab audio. Three authored consequence transmissions still have **no recorded voice**; do not move to a second destination or invest in animated footage before the first encounter's consequences and two-player experience are credible.

---

## Earlier audio integration checkpoint — 26 October 2026

**First real recording integrated in code (not yet browser validated):** `arcade/tomorrow-got-weird-proto/audio/clinic-welcome.mp3`. The 216,044-byte, approximately 27-second MP3 is the user-approved Google AI Studio take. Its exact Git blob was moved from an accidentally uploaded location under `arcade/tomorrow-got-weird/` without changing the original game's code. The path is game-local and durable; no new audio subsystem is introduced.

The **Approach the intelligence** click now calls the existing audio player with that recording. Playback is user-initiated, the portal remains separate, and the same scene keeps a compact manual text fallback when playback fails. Other transmission audio slots remain empty, so complication and endings still appear in readable text.

**Open quality check:** The user previously shared an editor screenshot containing spoken welcome wording that differs from the prototype's earlier drafted transcript (for example, the recording draft begins with *Congratulations on winning your complimentary enhancement*). We have **not** independently transcribed or heard the uploaded recording in this integration task. The expandable text is therefore labelled *scene text*, not claimed as an exact audio transcript. Before shipping an audio-primary experience more broadly, reconcile the full text to the final recording; then check mute, replay, accessibility, user-gesture playback and actual video-call screen-share audio in a browser.

---

## Earlier prototype iteration — 26 October 2026 · Voice-first, scene-led presentation

**Code state:** isolated TGW PROTO presentation implemented and a simulated-DOM end-to-end interaction test passed. This is **not** evidence of browser deployment, real voice playback, screen-share reliability, or a two-person playtest.

**Design choice:** the intelligence is an authored third presence who addresses *both* travellers. The tutor operates the shared screen but is not cast as narrator/game master. Between transmissions, humans invent, persuade, bargain and reflect.

**UI change:** replace the previous large full-speech cards with the uninterrupted clinic image and compact lower-edge panels. Arrival remains nearly free of chrome; the two pitch prompts, final decision, response options, and reflection occupy only as much space as needed. The image is still a static background, not a looping video.

**Transmission points and exact scripts are defined in the game-local `TRANSMISSIONS` table:** welcome, synthetic-status disclosure, acceptance, safer counteroffer, and departure. Each event has its own player-initiated transition, short visible headline, optional transcript, and distinct onward step. The clinic does not listen to or interpret speech. Only explicit choices determine which authored response follows.

**Crucial asset distinction:** `VOICE_ASSETS` has **five explicit null entries**: no recordings have been uploaded or integrated. For now, a silent preview shows a compact expandable transcript and allows users to continue. Once the recordings arrive, connect verified game-local file paths; the code already handles playback on user interaction, mute, replay, transcript toggle, voice-ending progression, and playback-failure fallback. The existing `Text` toggle opens the full transcript; it is **not** synchronised word-by-word captions. Evaluate whether timed captions are worth implementing after the real audio is tested.

**Production constraints:** preserve the established wormhole entrance, public original game, shared Arcade runtime, and current opt-in card. No new shared engine, backend, AI speech generation during play, AI speech interpretation, continuous narration, or ambient sound assets are introduced.

**What to inspect next:** laptop and mobile legibility; whether the lower panels preserve sightlines to the core; clarity of the silent-preview fallback; real audio mix and screen sharing once voice clips arrive; whether players still feel agency with one screen operator; and whether the final response is satisfyingly connected to their chosen enhancement. Only move to another destination after this first one is actually played.

---

## Earlier prototype iteration — 26 October 2026 · Imagination and persuasion first

**Implemented in the isolated prototype; JavaScript parsed and the complete interaction smoke-tested with a simulated DOM. Not yet manually browser-validated, deployed-confirmed or played by two people.**

**Problem corrected:** the prior prototype offered three ready-made upgrades and only made original invention optional. That made the easiest path a catalogue selection and weakened the original game's imaginative challenge.

**New episode-specific interaction:**

1. **Arrival:** the intelligence is encountered in the same New Tokyo clinic environment.
2. **Welcome / transmission:** the Clinic invites **both travellers** to imagine an original enhancement and explain why each deserves the clinic's single prize.
3. **Pitch:** both travellers speak their invention and make a persuasive case. The interface explicitly reminds players that each person pitches before conceding. No speech recognition, separate submission forms, timers or scores.
4. **Agreement:** after both pitches, players record **one original enhancement** (including a possible combined invention) and **one recipient**. The confirmation is disabled until both fields are complete.
5. **Complication:** the chosen recipient will be classified as synthetic, potentially changing how others view their humanity, while the companion becomes legal guarantor. The shared agreement is repeated for context, but the scripted complication does **not** adapt semantically to the typed invention.
6. **Negotiated response:** the pair can accept the terms (classification + guarantee), demand a safer deal (a seven-day trial with companion-controlled reversal), or walk away (prize withdrawn; unsettling disclosure that their minds were mapped).
7. **Reflection / departure:** players can reconsider the outcome or return to the same portal. There is **no next future implemented yet**.

**Recording-ready first transmission (screen text matches this script):**

> Welcome to the Human Evolution Clinic. Ah, you've both arrived. Wonderful.
>
> You've won one entirely bespoke human enhancement. Whatever you can imagine, we can create.
>
> There is one small limitation: only one of you may receive it.
>
> I'd love to hear what each of you has in mind, and why you believe you deserve it.
>
> Please, convince each other. I'm very curious to see what you decide.

**Recording-ready complication:**

> How lovely. Before we begin, a routine disclosure: the recipient will be legally reclassified as synthetic. Some people may no longer regard them as human. Their companion will also become their legal guarantor.

**Audio status:** voice style exploration is underway outside the repository, but **no recorded voice or ambience is integrated**. The interface currently provides readable text. Once a recording is supplied, verify the script, caption parity and screen-share audio reliability before introducing playback.

**Repeatable production model:** build reusable *technical foundations* (a scene, transmissions, accessible reveal/choice controls, navigation and eventual audio playback), **not** a compulsory invention/persuasion mechanic for every destination. This episode's distinctive conversational value comes from free-form invention plus competing claims to one prize. A second future must justify its *own* mechanics and conversation stakes before being produced. No generic episode engine is authorised yet.

**Next:** manually inspect mobile and desktop layout, have tutor and learner actually play the episode with one person operating the shared screen, and evaluate whether both pitches are substantive, the twist changes the negotiation, and the script sounds natural when spoken. Only then decide how to refine pace and attach voiced transmissions.

---

## Earlier prototype implementation checkpoint — 26 October 2026 (superseded)

**State: coded on the isolated prototype branch; automated interaction smoke-tested. Not manually validated or playtested with a tutor and learner.**

The prototype no longer contains the inherited 25-card gameplay. It now presents one small, authored episode within the same Upgrade Clinic environment:

1. **Portal → arrival** with a deliberately minimal scenic overlay, no bulky text box or in-scene theme control.
2. **Encounter → negotiation**: two real participants make their case for a single complimentary enhancement, select one recipient (Traveller 1 or Traveller 2) and one enhancement, including an optional custom proposal.
3. **Authored complication**: the clinic reveals that the recipient would be reclassified as synthetic and the companion designated as legal guarantor.
4. **Reconsideration → response**: the pair talks again and deliberately chooses one of three authored reactions (accept, counteroffer, or walk away).
5. **Consequence → departure**: each response displays a distinct fictional outcome; both can reflect, revisit the response, or return to the portal.

**This is not an AI storyteller or a conversation-aware simulation.** The UI does not listen to the players, interpret speech or evaluate arguments. Only button choices drive the authored transitions. A selectable recipient plus a shared decision is a *working interaction hypothesis*, not a proven two-person game design. The upgrade and synthetic-status complication adapt the original scenario's identity/trust concerns while making a joint decision concrete.

**Next evaluation:** inspect the live screens at realistic laptop and mobile sizes; play the entire sequence in a shared video lesson; watch for whether both people contribute naturally, whether the complication changes the discussion, whether the choice controls feel useful or mechanical, and whether departure creates a desire to explore another future. Do not commission looping environment video or expand to other futures until this provides evidence.

---

## 1. Why this direction exists

The present Tomorrow Got Weird has excellent material for imaginative conversation, but there is a gap between its promise and its experience:

- The Arcade cover suggests travel, wonder, strange worlds and discovery.
- The portal introduction suggests that something extraordinary is about to happen.
- The gameplay largely resolves into a scenario question, supplementary prompts, a survival prompt, a twist and progress controls.

That makes it a worthwhile conversation activity, but not yet an experience that fulfils the visual fantasy. The issue is **not simply insufficient artwork**. It is that the fictional future is presented mainly as **content**, rather than experienced as a **situation that unfolds**.

The prototype asks whether we can close that gap **without losing Atlas's defining strength: rich one-to-one conversation between tutor and learner**.

### Thesis

**Two people travel through a series of impossible futures, encounter consequential situations, make decisions through conversation, face an authored complication, adapt together, and move onward.**

Each future is a **self-contained mini-episode**, not a chapter in a large continuous RPG.

The intended emotional arc is **arrival → orientation → decision → complication → response → departure**.

---

## 2. Non-negotiable: it must work for two people

This is the most important correction to the initial concept.

The arrival/journey fantasy initially sounded like a single-player adventure with a tutor watching or operating controls. **That is not good enough for Atlas.**

Both participants must have a meaningful reason to speak, listen, react and influence the episode. The interface should serve their interaction, not substitute for it.

**Working two-person hypothesis, to test rather than assume:**

- Both participants are **travellers in the same future**, rather than one being the sole protagonist and the other a passive host.
- The situation gives them reasons to form potentially different views or propose different actions.
- They exchange views, challenge or negotiate them, and try to establish a shared response.
- A well-timed complication alters the situation, giving both a fresh reason to reconsider.
- A tutor may operate the controls during screen-sharing, **but clicking a reveal is not itself sufficient player agency**.
- Learner speech should not become scripted lines, timed exercises or answers to a disguised worksheet.

A possible lightweight loop is **independent positions → comparison/disagreement → shared decision → complication → revised joint response**. This is a *candidate*, not yet the approved rule set. Some futures may need a stronger role or information structure.

**Test question:** If two fluent adults played it, would both naturally want to talk at the important moments, without a teacher having to manufacture participation?

If the answer is no, more spectacular visuals do not rescue the design.

---

## 3. The experience: arrive inside a future

| Moment | What the pair experiences | Design job |
| --- | --- | --- |
| **Arcade discovery** | They encounter Tomorrow Got Weird's striking cover. | Promise an unusual journey. |
| **Portal / entry** | They move from the familiar Atlas hub into a future-hopping world. | Establish anticipation and continuity with the cover. |
| **Arrival** | A distinct future is revealed; they understand where they are and what makes it strange. | Create a sense of place without lengthy reading. |
| **Situation & decision** | A concrete dilemma asks both participants to take or negotiate a position. | Generate real conversation, not mechanical button clicking. |
| **Anomaly / twist** | The situation changes at a chosen dramatic moment. | Make the existing authored twist land as an **event**, not an extra text panel. |
| **Response** | Both participants reconsider, defend, bargain, or adapt. | Make the changed situation matter conversationally. |
| **Extraction** | The episode resolves or is left behind; the next future awaits. | Make onward travel feel intentional without a long cutscene. |

The game should permit brief visits, skipping, revisiting and flexible lesson pacing. **A journey does not require players to complete all 25 futures in order.**

### Crucial distinction

**Not:** open card → answer question → expand text → next card.

**Intended:** arrive somewhere → discover the dilemma → interact with another person → something changes → react together → jump onward.

This is an **experience direction**, not permission to invent a simulated world that makes unsupported claims about understanding players' spoken choices.

---

## 4. Visual and interaction direction

**Scene-led, not asset-led.** This was a deliberate clarification in the concept discussion.

The proposal is **not** a new full-bleed illustration for every click, nor a cinematic slideshow overlaid with questions.

Instead, aim for **one coherent future environment with multiple meaningful states**:

1. **Arrival:** a recognisable atmosphere, place and central dilemma.
2. **Active conversation:** the environment remains present but settles into a calm, highly readable composition.
3. **Anomaly:** a controlled visual transformation accompanies a new complication.
4. **Departure:** a short, legible transition communicates movement to another future.

Possible expressive tools include lighting shifts, environmental overlays, transmission interruptions, carefully staged objects, typography, sound accents or restrained motion. **They should be chosen because they clarify the situation or intensify the reveal**, not because more animation looks expensive.

The existing cover and portal establish an aesthetic promise; the playable world must feel like their continuation. An individual future may have a distinctive scene identity — an upgrade clinic, living city, sentient forest or alien encounter — without requiring 25 fully animated illustrations.

**During conversation:**

- Speech and the central situation remain visually dominant.
- Environmental animation settles; it should not distract during video calls.
- On-screen language is easy to read at screen-share sizes.
- Reveal motion is brief, clear and responsive.
- Reduced-motion and muted/no-audio play remain good experiences.
- Mobile and modest laptops remain legitimate use cases.

**If the scenario art makes the game harder to follow, it has failed its job.**

---

## 5. How the world can “react” without a fake simulation

Initially, use **authored dramatic states**, not generated branches or AI interpretation of live speech.

For example, the current upgrade scenario already contains an authored twist about feeling more machine than human and other people becoming less trusting.

The prototype could present that change as a visible **reality anomaly**: the clinical environment shifts, a transmission interrupts, and the consequence is revealed. Both participants then have to respond.

That is **dramatic responsiveness to an intentional game event** — not proof that the game observed, understood or adjudicated anything the players said.

Avoid claims of consequences determined by choices unless real choice-to-outcome logic is built and justified.

---

## 6. First proving scenario

**Candidate: the Upgrade Clinic**, based on an existing Tomorrow Got Weird scenario.

Why it is useful as an initial design test:

- A distinctive physical setting is easy to understand visually.
- Body and brain enhancement choices create differing values and trade-offs.
- The existing authored twist challenges identity, trust and regret.
- It offers opportunities for a genuinely **two-person** decision or disagreement.

**Do not simply re-skin the current question.** Design the interaction so the second participant has something consequential to contribute.

A candidate episode:

1. Both travellers arrive at an enhancement clinic.
2. Each forms a view about which upgrades are worth accepting and why.
3. They must respond to a shared constraint or reach a joint decision. The precise constraint and rule are **unresolved**.
4. The authored trust/identity complication arrives.
5. Both respond: keep the choice, renegotiate it, or devise a way forward together.
6. The episode concludes; the portal becomes available.

**Open design problem:** What is the smallest two-person mechanic that creates genuine reciprocal influence here? This must be settled through design and tested in use before declaring the flagship model successful.

The first scenario is a **proof of the experience**, not a commitment to a bespoke engine or a complete 25-world art production.

---

## 7. What to retain from the current game

The prototype is intentionally established as a separate seventh Arcade card. At creation it retains the **same cover, portal video/intro and all 25 original scenarios**. This provides a stable comparison with the shipped version.

Preserve unless there is a demonstrated reason to change:

- the public Tomorrow Got Weird game and its existing saved progress;
- useful authored scenario questions, twists and prompts as source material;
- Atlas's normal Arcade navigation, appearance and session conventions;
- simple screen-share operation;
- the ability to select or move between futures.

The new prototype already has its own route and progress identity:

- Prototype route: `/arcade/tomorrow-got-weird-proto/`
- Prototype registry ID: `arcade:tomorrow-got-weird-proto`
- The seventh card is an opt-in display on a signed-in browser/account; its direct URL is **intentionally discoverable**. This is **not** a private security boundary.

No additional shared engine, backend, account system or new top-level product structure is justified by this concept.

---

## 8. What not to build by default

Resist these temptations unless playable evidence demonstrates a real need:

- 25 individually commissioned cinematic scene sequences upfront;
- full-bleed image swaps at every stage;
- a 3D explorable city or continuous open world;
- a branching RPG, invented AI character or open-ended simulation;
- speech recognition, automated speech scoring or AI-generated adjudication;
- elaborate points, survival scores or progress mechanics without gameplay value;
- lore exposition, forced scripts or lengthy cutscenes;
- roles where the tutor merely reads out prompts and the learner does all the playing;
- a premature reusable “future-world engine”.

The aim is **one extraordinary, conversationally compelling episode**, not architectural theatre.

---

## 9. How we judge the first experiment

Inspect the working result in-browser, then play it **with two actual people**. These are product questions, not claims already verified:

1. **Arrival:** Does the move from the cover/portal into play feel like entering a real fictional situation?
2. **Clarity:** Can both participants grasp what to do quickly, without a lengthy rules explanation?
3. **Two-person integrity:** Are both meaningfully participating, rather than one providing answers while the other presses buttons?
4. **Conversation:** Does the situation produce authentic, interesting talk — not a series of classroom prompts?
5. **Anomaly:** Does the twist materially change the conversation, or merely add decoration?
6. **Game feel:** Are state changes purposeful, readable, satisfying and memorable?
7. **Usability:** Does it remain comfortable during a live video lesson and on an ordinary screen?
8. **Repeatability:** Is the approach strong enough to support other futures without every episode requiring bespoke infrastructure?

**Failure signals:** a prettier worksheet; a passive tutor; a predictable text reveal dressed up as drama; slow cinematic transitions; or interaction that rewards clicking more than speaking.

When the prototype works, derive a coherent pattern for the remaining futures. If it does not, change the **play structure** before buying more atmosphere.

---

## 10. Immediate next step and decision status

**Next:** Manually play the integrated Clinic welcome in-browser at laptop and mobile sizes; verify that it really plays after Approaching, check the optional scene text against the recording, and test whether both travellers hear it via shared video-call audio. Decide pacing and scene presentation from that evidence. Other voice recordings and a two-person playtest are still outstanding.

**Decided:**
- Future-hopping is the experience fantasy.
- Each future is a contained episode.
- Both people must have meaningful participation.
- Scene states and dramatic transitions are preferable to an image slideshow.
- The public original stays untouched while experimenting in TGW PROTO.

**Not decided:**
- Exact participant roles, turn structure and decision mechanic.
- Whether an upgrade-clinic constraint or alternative premise best produces bilateral play.
- Final visual composition, image count, audio and animation style.
- Whether the new experience deserves to replace the original or be renamed.
- How many scenarios, if any, should be rebuilt after the first.

This is a **working design-direction record**, not the canonical `GAME.md`. Once the actual rules, player roles and states are settled, synthesize the approved design into a game specification rather than treating every concept here as an implementation requirement.

> **Guiding test:** The future should feel like a place. The complication should feel like an event. **The conversation between two people must remain the game.**
