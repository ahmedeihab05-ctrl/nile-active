# Nile Active — PRD (living doc)

## Original problem statement
Build the Nile Active movement platform — premium, community-led site combining endurance sport, culture, fundraising and humanitarian impact for Sudan. Started from a static HTML v8 landing and expanded page-by-page. Palette: green + cream. Phrase: الحركة بركة (Al Haraka Barakah / Movement is blessing).

## Delivered so far
### Site (all static HTML, hosted under /app/frontend/public/)
- `/nile.html` — HOME (v8 landing preserved; nav wired to all pages)
- `/about.html` — ABOUT (positioning, guiding phrase, 4 core actions, journey, CIC structure)
- `/schedule.html` — SCHEDULE (calendar strip, filter chips, 7 placeholder events)
- `/chapters.html` — CHAPTERS (Southampton featured + 8 chapter tiles + "start a chapter" apply form)
- `/campaigns.html` — CAMPAIGNS (Run For Sudan featured + 5 upcoming/placeholder tiles)
- `/run-for-sudan.html` — CAMPAIGN DETAIL (facts, steps, live progress bar + leaderboard, gallery, sponsors)
- `/impact.html` — IMPACT (4 live-placeholder counters, milestones, endorsements, press, Sadagaat + Ethar partner logos)
- `/media.html` — MEDIA (press strip, featured interview mock, quotes, gallery)
- `/press.html` — PRESS KIT (6 download cards, fact sheet, approved quotes)
- `/store.html` — STORE (6 products with CSS-drawn mocks + swatches + add-to-bag)
- `/join.html` — JOIN (6 onboarding paths with dynamic form)
- `/contact.html` — CONTACT (department cards + full contact form + HQ map placeholder)

### Shared shell
- `/assets/nile.css` — design tokens, topbar, footer, buttons, cards, reveal animation, responsive rules
- `/assets/nile-shell.js` — auto-injects topbar (active-nav aware) + footer + counter animation + reveal observer

### Assets in /img/
- Nile Active logo (green/cream) hosted remotely
- 5 cropped background posters (rfs1_left/right, rfs2_left/right, runseq)
- Sadagaat UK logo + Ethar Relief logo

## Phase status
- **Phase 1 (public site)**: COMPLETE — all 12 pages up, all cross-linked, all `data-testid` attributes present.
- Content: PLACEHOLDER text throughout (per user request — they will fact-check + edit).
- Counters, progress bars, leaderboards: animated placeholders (ready for Strava/JustGiving wiring in Phase 3).

## Backlog / Next
- **P0**: User fact-check + copy edits across all 12 pages
- **P1**: Real photography → replace CSS-drawn product mocks + gallery placeholders
- **P1**: Wire donate → Sadagaat / Ethar / JustGiving (when Gift Aid setup live)
- **P2**: Phase 2 backend — accounts, chapter dashboards, ambassador applications
- **P2**: Strava integration for live km counter
- **P3**: Mobile app (deferred until 1000+ members / active chapters)

## Notable
- Home page (`/nile.html`) preserves the v8 landing design with its own custom nav (Campaigns/Schedule/Join/Impact/Media/Store) — different from other pages' standard nav.
- Every interactive element carries a `data-testid` for future testing.
- Domain target: nile.active — currently deployed under preview URL.
