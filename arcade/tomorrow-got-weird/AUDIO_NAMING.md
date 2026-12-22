# Tomorrow Got Weird — audio naming standard

Locked production convention, 6 December 2026. Applies to new audio in the current Tomorrow Got Weird game at `arcade/tomorrow-got-weird/`, not the archived scenario deck.

## Filenames

- Narrative: `<sequence-prefix>-<two-digit-beat>-<purpose>.wav`
- Branching outcome: `<sequence-prefix>-<two-digit-beat><lowercase-branch>-<outcome>.wav`
- Question bank: `<sequence-prefix>-<stable-question-id>-question.wav`
- Matched answer: `<sequence-prefix>-<stable-question-id>-reveal.wav`
- Non-narrative loop: `<sequence-prefix>-<purpose>-loop.<extension>`

Lowercase ASCII, hyphens, zero-padded numbers; no spaces, underscores, timestamps, or take numbers in final production names. Use a stable prefix for each sequence. Do not derive question IDs from a randomised round number. Keep rejected takes outside deployed assets.

## Human Evolution Clinic — existing production assets

The eleven original Clinic recordings live in `assets/clinic/audio/` with these filenames: clinic-01-arrival, clinic-02-discovery, clinic-03-investment, clinic-04-analysis, clinic-05-revelation, clinic-06-revelation, clinic-07-authorisation, clinic-08a-both-accept, clinic-08b-both-reject, clinic-08c-split, clinic-09-farewell (all .wav).

05 introduces the first traveller's complication; 06 introduces the second traveller's complication. Their sequence numbers already distinguish them. If a future coordinated rename is justified, use clinic-05-first-reveal.wav and clinic-06-second-reveal.wav, updating every reference in the same commit. Do not rename functioning assets just for cosmetic consistency.

## MIRAI — Temporal Intuition Experiment

Store MIRAI recordings in `assets/clinic/audio/` alongside the original Clinic recordings. MIRAI is a distinct sequence prefix, not a new destination folder.

Existing intro filenames (preserve):
- mirai-01-arrival.wav
- mirai-02-evolution.wav
- mirai-03-invitation.wav
- mirai-04-proposition.wav
- mirai-05-invitation.wav (formal experiment invitation/rules)

The implementation already uses category-based IDs. Retain them, rather than introducing a conflicting q01 convention. Lowercase the authored ID in filenames; preserve the uppercase ID in game data. Use **reveal**, not revelation, for the matching MIRAI answer recording.

| Authored ID | Question recording | Reveal recording |
|---|---|---|
| G01 | mirai-g01-question.wav | mirai-g01-reveal.wav |
| G02 | mirai-g02-question.wav | mirai-g02-reveal.wav |
| G03 | mirai-g03-question.wav | mirai-g03-reveal.wav |
| N01 | mirai-n01-question.wav | mirai-n01-reveal.wav |
| N02 | mirai-n02-question.wav | mirai-n02-reveal.wav |
| N03 | mirai-n03-question.wav | mirai-n03-reveal.wav |
| L01 | mirai-l01-question.wav | mirai-l01-reveal.wav |
| L02 | mirai-l02-question.wav | mirai-l02-reveal.wav |
| L03 | mirai-l03-question.wav | mirai-l03-reveal.wav |
| E01 | mirai-e01-question.wav | mirai-e01-reveal.wav |
| E02 | mirai-e02-question.wav | mirai-e02-reveal.wav |
| E03 | mirai-e03-question.wav | mirai-e03-reveal.wav |

G01 is already referenced in the implementation; the other rows specify filenames, not evidence that recordings exist or are integrated. The current bank contains 12 authored IDs; the intro specifies eight predictions per run. This is not a change to the draw mechanic.

Use matching names in the recording workflow and code registration (e.g. `G02-question`, `G02-reveal`). A new recording is complete only when the approved audio is saved under its canonical filename and its matching transcript and playback references are verified.

For new narrative beats, continue sequential numbering without reusing existing slots. Use descriptive unique purpose labels where practical.

## First Contact — Dima

The four introductory beats use the following files under `assets/first-contact/audio/`:

- Beat 1: `contact-01-welcome.wav`
- Beat 2: `contact-02-role.wav`
- Beat 3: `contact-03-exchange.wav`
- Beat 4: `contact-04-decision.wav`

Use the `contact` sequence prefix for new First Contact recordings. The approved dialogue remains in `CONTACT_INTROS` in the game source.

## Compatibility

Preserve already referenced Clinic, MIRAI and Perfect City assets and paths. Do not delete apparently obsolete or unnumbered assets until their use has been checked across code, data and deployment. The existing `assets/clinic/clinic-atrium-loop.mp4` is an ambient video, not a narration recording.

Renames of deployed assets require an atomic reference update, playback validation and coordination with active development.
