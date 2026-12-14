# File reference

One-line role for each tracked file. Update this table when the tree changes.

**Last updated:** 2026-10-22

**Project root:** `D:\Projects\web\4e\Alter_Ego` (Alter Ego). Master spec: [PROJECT.md](../PROJECT.md).

## `doc/`

| File | Role |
|------|------|
| `README.md` | Index of documentation; maintenance rules; last agent sync |
| `project.md` | Readable project description (English) |
| `requirements.md` | Functional/non-functional requirements with IDs |
| `roadmap.md` | Phases, completed online-campaign plan, backlog |
| `todos.md` | Host, developer, and agent checklists |
| `architecture.md` | Stack, API, data flows |
| `legal.md` | Trademarks, unofficial fan notice, GPL scope |
| `data.md` | Compendium data not in Git; import policy and git safeguards |
| `compendium-schema.md` | Normalized compendium schema + ETL pipeline (tools/normalize), read path, hybrid (B-024) rules |
| `normalize-warnings-expert-brief.md` | Non-technical briefing on full-DB normalize warnings (2,999 items) for 4e rules experts; copy to Google Docs for workshops |
| `game-editor.md` | GM encounters: rest mode, initiative, rewards ([game-editor.md](game-editor.md)) |
| `deploy-online.md` | VPS deploy: static app + Node API |
| `mac-build-ohne-mac.md` | macOS CI builds without a Mac |
| `files.md` | This file reference |
| `bugs.md` | Bug and limitation tracker |
| `tests.md` | Test strategy and manual checklist |

## `.cursor/rules/`

| File | Role |
|------|------|
| `git-branching.mdc` | Agent creates short-lived feature branches; no long-lived component branches; delete after merge to `main` |
| `git-push-after-commit.mdc` | After a commit the user asked for, also push the current branch to `origin` |
| `git-status-in-reply.mdc` | End every repo-touching reply with an explicit **Git:** commit/push status line |
| `verify-on-live.mdc` | Browser and compendium checks use the live app: commit on the feature branch, merge to `main`, push, delete the feature branch, then wait for a manual Alter Ego deploy. Do not switch to the Server Management workspace |
| `documentation.mdc` | Keep `doc/` and `PROMPT.md` in sync after completed work |
| `response-language.mdc` / `language-english-default.mdc` | English-only chat and repo text for screen-reader accessibility |

## `rules/`

| File | Role |
|------|------|
| `README.md` | Index of UI / frontend rules for agents |
| `ui.md` | Tailwind, hub layout, readable dynamic choice buttons |
| `character-generator.md` | Load → level-up / new-character → creation step order |
| `playlist.md` | Top-of-playlist screen behavior |

## Root

| File | Role |
|------|------|
| `index.html` | Redirect to `/src/` (dev entry when serving repo root) |
| `README.md` | User-facing quick start, formulas summary, print/PDF |
| `LICENSE` | GNU GPL v3.0-or-later — application source code only |
| `PROMPT.md` | Agent instructions and doc-maintenance contract |
| `package.json` | npm scripts: `dev`, `build:app`, `deploy:live`, `pull:live`, `check:legal`, `tauri:dev`, `tauri:build`, `pdf`, `party:index` |
| `vite.config.js` | Vite multi-page build → `dist/app/` |
| `Dockerfile` | Multi-stage single-container build (frontend + API); runtime stage copies `src/`, `metadata/`, `data/` (the API imports them at runtime), compendium DB provided via volume |
| `.dockerignore` | Keeps the Docker build context small and secret-free (excludes `data/**/*.db*`, import cache) |
| `.gitignore` | Excludes compendium DBs, import cache, `sync-from-live/`, secrets, build output |
| `.gitattributes` | Line-ending normalization: LF for `*.sh`/`ops/**` so shell scripts run on Linux from a Windows checkout; CRLF for `*.ps1`/`*.bat`/`*.cmd`; marks binaries |
| `docker-compose.yml` | Standalone single-host run (localhost:3000 + two data volumes) |
| `app-icon.png` | Source for `npx tauri icon` (desktop icons) |
| `package-lock.json` | Locked dependency versions (Playwright) |
| `dimensions.json` | A4 page size (210 mm × 297 mm) and the older reference grid; `--scale` |
| `output/*.pdf` | Generated PDFs from `npm run pdf` (not source) |

## `ops/` (VPS hosting)

| File | Role |
|------|------|
| `ops/env.example` | Server env template; copy to gitignored `ops/server.env` |
| `ops/vps/bootstrap.sh` | Fresh Ubuntu 26.04 hardening + Docker + Coolify install |
| `ops/vps/harden-ssh.sh` | Disable SSH passwords / root-password login (run after key login works) |

## `metadata/`

| File | Role |
|------|------|
| `editor.json` | Character editor wizard: steps, compendium categories, `writesTo` paths |
| `race-subraces.json` | Parent race → subrace id map (Dragonborn, Dwarf, Eladrin, Elf, Gnome) |
| `race-replacements.json` | Curated subrace→base trait/power replacement overrides (keyed by subrace id; merged with auto-parsed replacements) |
| `race-monster-fluff.json` | Curated race→monster flavor overrides (keyed by race id/name): `monsterIds`/`monsterNames` to source lore from, or `disabled` to suppress; default is exact race-name → monster-name match |
| `race-build-options.json` | Dragonborn, Genasi, and Human build-choice definitions (power picks). Human is Heroic Effort or a bonus at-will |
| `starting-equipment.json` | Level-1 starting equipment kits by class/build (PHB Fighter kits; stub Fighter fallback; Warlord marshal builds including Insightful) |
| `class-build-options.json` | Build choices and level-1 starter power slots. Warlord seeds follow each build's suggested powers in the compendium entry |
| `class-feature-powers.json` | Powers granted by a class feature. Warlord grants Inspiring Word, and Battlefront Shift when Battlefront Leader is taken |
| `equipment-stats-overrides.json` | PHB mundane armor/weapon stats used only when the compendium stat block does not state that number. An override whose armor category disagrees with the item name is ignored (live Cloth is `armor1`; the stub used that id for Chainmail) |
| `magic-equipment-tiers.json` | GM-editable magic enhancement tiers for base weapons/armor: bonus (+1/+2/+3) → item level + enhancement price (`magicCostGp`); total price = base item cost + tier price |
| `catalog-counts.json` | Expected compendium entry counts per category (import validation) |
| `source-books.json` | Source-book reference (title/release_date/edition_era) seeding the normalized `source_books` table; the **writable** source of truth for the GM's "filter source by date" (edited via `PUT /api/source-books/:code`) |
| `README.md` | Index of metadata files; points to Alter Ego `PROJECT.md` |

## `data/`

| File | Role |
|------|------|
| `README.md` | Where `alter_ego.db` lives after import |
| `samples/compendium-stub.json` | Stub races/classes/feats until DB exists |
| `alter_ego.db` | *(planned)* SQLite compendium after importer runs |
| `background-effect-overrides.json` | Curated background effects (HP substitute, initiative) keyed by id/name |
| `class-effect-overrides.json` | Curated class-feature effects (static initiative) keyed by class id/name |
| `reference/` | Local book and magazine PDFs for comparison. Gitignored. Not shipped. |

## `scripts/`

| File | Role |
|------|------|
| `export-pdf.mjs` | Playwright: local HTTP server → A4 PDF in `output/` |
| `check-sheet-print.mjs` | Fills a dense level-10 sheet and checks every value stays inside the A4 page at 8pt or larger (`npm run check:sheet`) |
| `build-party-index.mjs` | Scans `src/party/*.json` → writes `src/party/index.json` |
| `pack-player.mjs` | Legacy: browser player zip with start scripts |
| `post-build-app.mjs` | Copies metadata, party, favicon, and DB into `dist/app/` after Vite build |
| `pull-live.mjs` | SFTP download of live `public_html` → `sync-from-live/` (`.env.deploy.local`) |
| `pull-live-data.mjs` | SFTP download of live `data/` → local `data/` |
| `push-live.mjs` | SFTP upload of `dist/app/` to live site (`npm run deploy:live`) |
| `test-campaign-api.mjs` | Smoke test: campaign + encounters + spawn actors (port 3099) |
| `audit-background-parse.mjs` | Dev audit: background HTML patterns vs parser coverage |
| `audit-race-subraces.mjs` | Dev audit: benefit-only race entries vs `race-subraces.json` (exit 1 if unmapped) |
| `bump-version.mjs` | Increments the `package.json` patch version by 1 (run by the `pre-commit` hook; skip with `ALTER_EGO_SKIP_BUMP=1`) |
| `check-no-db-tracked.mjs` | Fails if Git tracks `*.db` or `sync-from-live/` (`npm run check:legal`) |

## `tests/`

| File | Role |
|------|------|
| `helpers/test-server.mjs` | Spawns temp API + SQLite; shared fixtures and injection payloads |
| `api-security.test.mjs` | SQL injection, auth, payload limits (online API) |
| `validate-character.test.mjs` | Server/client character JSON validation |
| `character-io.test.mjs` | Export filename sanitization, import |
| `party-loader.test.mjs` | GM file picker, folder/text import |
| `html-escape.test.mjs` | XSS escaping for GM/party UI |
| `race-subraces.test.mjs` | Subrace map and base-race filter |
| `race-parse.test.mjs` | Race HTML parsing, metric helpers, notes compaction, power-card stripping, Genasi ability panel (fixed bonus plus a required either-or), Genasi manifestation short lines and the Racial Traits power link |
| `race-selections.test.mjs` | Race build decisions: powers gated behind manifestation choice; Watersoul fixed bonus, column choice, and applied summary; manifestation sheet values (water breathing, resistance, saves) |
| `compendium-links.test.mjs` | Compendium term linking (longest-first, boundaries) |
| `normalize.test.mjs` | Normalizer ETL: tables created, race/subrace split, exact `power_type`, armor/weapon stats, multi-tier `item_level` split + parent cost, source-book dates, meta counts, monster/feat/ritual stub rows |
| `monster-parse.test.mjs` | Monster stat-line parsing and spawn stat resolution |
| `feat-parse.test.mjs` | Feat listing, prerequisites, bonuses, ritual-caster grant |
| `hybrid-merge.test.mjs` | PH3 hybrid merge math, proficiency intersection/union, pairing rule, power coverage |
| `subrace-hydrate.test.mjs` | `race-subraces.js` static default + DB hydration (`setSubraceMap`/`hydrateSubracesFromProvider`) |
| `race-replacements.test.mjs` | Subrace replacement parsing + suppression: `parseRaceReplacements`, `resolveReplacedBaseItems`, preview/grant/notes suppression |
| `monster-fluff.test.mjs` | Monster-race lore: `extractMonsterFlavorFolds` keeps prose/drops stats, combined preview appends a collapsed fold, curated `getCuratedMonsterRefs` overrides |
| `hybrid-sheet.test.mjs` | Hybrid HP/surge wiring: `computeMaxHp` prefers `selections.hybridMerged` when hybrid; `applyHybridClassStats` merges both classes onto the sheet |
| `equipment-slot.test.mjs` | Worn-item slot eligibility prefers the normalized `item.slot` (amulet/cloak → neck, ring → ring1/ring2), with name-heuristic fallback |
| `feedback-api.test.mjs` | Feedback API: public POST + validation (required/enum/length), GM-only list/stats/PATCH/DELETE, stats aggregation |

## `server/`

| File | Role |
|------|------|
| `index.mjs` | Express app: CORS, rate limit, `/api/campaigns`, `/api/homebrew`, `/api/source-books`, `/api/feedback` |
| `db.mjs` | SQLite schema and queries (includes `homebrew_entries`, `feedback`) |
| `auth.mjs` | Bearer token hashing and middleware (`requireAnyGmToken` for homebrew writes) |
| `validate-character.mjs` | API-side character JSON validation |
| `validate-feedback.mjs` | API-side feedback validation (category/area/severity enums, length caps, `prepareFeedback`) |
| `routes/campaigns.mjs` | Create campaign, list/sync characters, GM rewards |
| `routes/encounters.mjs` | Encounters + actors; phase PATCH |
| `routes/homebrew.mjs` | Shared homebrew CRUD (`GET` public; writes require GM token) |
| `routes/source-books.mjs` | Source-book dates: `GET` public, `PUT /:code` requires GM token |
| `routes/feedback.mjs` | Feedback: `POST` public submit; `GET` list/`GET /stats`/`PATCH :id`/`DELETE :id` require GM token |
| `homebrew.mjs` | Homebrew entry storage, `hbrw_{gm}` SourceBook, index text |
| `source-books.mjs` | Read/write `metadata/source-books.json`; `getSourceBooks` merges the seed with all normalizer-discovered codes; validates date/era on `updateSourceBook` |
| `compendium.mjs` | Server compendium lookup (official + `hb_*` homebrew ids); `listSourceBookCodes()` for the date editor |
| `apply-rewards.mjs` | GM reward application + compendium stub lookup |
| `spawn-actor.mjs` | Spawn party/compendium/duplicate/blank actors |

## `src/character/` (campaign sync)

| File | Role |
|------|------|
| `campaign-session.js` | `sessionStorage` for campaign id, role, token |
| `campaign-api.js` | Client for `/api/campaigns` |
| `homebrew-api.js` | Client for `/api/homebrew` (Workshop CRUD) |
| `feedback-api.js` | Client for `/api/feedback` (`submitFeedback` public; `listFeedback`/`getFeedbackStats`/`setFeedbackStatus`/`deleteFeedback` GM) |
| `source-books-api.js` | Client for `/api/source-books` (`getSourceBookDates` with DB fallback, `saveSourceBook`) |
| `gm-campaign-registry.js` | GM localStorage registry for multiple campaigns (tokens, invite URLs) |
| `encounter-api.js` | GM client for `/api/campaigns/:id/encounters` (phase, HP, initiative) |
| `rewards-api.js` | GM client for `POST …/characters/:id/rewards` |
| `actor-spawn.js` | Build NPC instance documents from party/compendium |

## `src/join/`

| File | Role |
|------|------|
| `index.html`, `join.js` | Player invite link handler (`?c=&t=`) |

## `.githooks/` (tracked git hooks)

| File | Role |
|------|------|
| `pre-commit` | Blocks staged compendium `.db` files and `sync-from-live/`; then runs `scripts/bump-version.mjs` and stages `package.json`. Skip DB check: `ALTER_EGO_SKIP_DB_CHECK=1`; skip bump: `ALTER_EGO_SKIP_BUMP=1`. Enable: `git config core.hooksPath .githooks` |

## `.github/workflows/`

| File | Role |
|------|------|
| `build-desktop.yml` | CI: Windows + macOS (Intel + Apple Silicon) installers; `workflow_dispatch` or tag `v*` |

## `src-tauri/` (desktop)

| Path | Role |
|------|------|
| `tauri.conf.json` | Tauri app config; `frontendDist` = `dist/app` |
| `src/lib.rs` | Registers dialog + fs plugins |
| `capabilities/default.json` | FS and dialog permissions |
| `icons/` | App icons (from `npx tauri icon`) |

## `dist/` (generated)

| Path | Role |
|------|------|
| `app/` | Vite production build (bundled into desktop app) |
| `alter-ego-player/` | Legacy `pack:player` output |

## `src/` — app shell

| File | Role |
|------|------|
| `index.html` | Home hub: logo header, Character generator vs Top of playlist (Tailwind, centered) |
| `assets/alter-ego-logo.png` | Placeholder homepage logo (4E Alter Ego wordmark, transparent background) |
| `assets/favicon.png` | Browser tab icon (4E Alter Ego mark, transparent background) |
| `app.css` | Shared hub/launcher shell styles (imports editor.css); includes `.nav-github` icon link |
| `launcher/` | Role picker (Player / GM) — desktop app entry; logo header |
| `player/index.html` | Player hub: generator + sheet only |
| `desktop/tauri-bridge.js` | Native save/open dialogs and party folder (Tauri) |
| `ui/app.css` | Tailwind build input (`@import tailwindcss`) |
| `ui/player-mode.js` | Hides GM nav when `mode=player` or session flag set |
| `ui/tailwind.html` | Legacy CDN snippet reference (prefer `app.css`) |

## `src/sheet/` — character sheet (page 1)

| File | Role |
|------|------|
| `index.html` | Read-only A4 sheet. Identity, abilities, hit points, defenses, action points, movement, senses, basic attacks, feats, a wide skills table, features, a power index, and equipped items. Each defense shows 10 + ½ level once, then ability, armor, class, feat, enhancement, misc, and item misc. No inputs on the page. Toolbar has Scale and **Include power and feat cards** |
| `sheet-fields.js` | Writes read-only cells and builds the power index (Consumable, Weekly, Monthly, Healing Surge, then At-Will / Encounter / Daily / Utility) and equipped-item lines. No compendium imports |
| `levels.html` | Level reference page only (for `pdf:levels`) |
| `../app.js` | Recalculates the sheet into the read-only cells. Print locks the scale at 100%. Include power and feat cards appends A4 power cards, then smaller feat cards, after page 1 |
| `../formulas.js` | D&D 4e math: half level, defenses, skills, attacks, HP, XP table. Armor check applies to Acrobatics, Athletics, Endurance, Stealth, and Thievery |
| `../sheet.css` | A4 layout (210 mm × 297 mm). Values are black and at least 8pt; labels are at least 7pt. Numbers are centered |

## `src/resources/` — shared player reference (character-independent)

| File | Role |
|------|------|
| `index.html` | Player Resources page: Values by Level (1–30) table, formula key, and Universal actions; each section tagged `data-section` for selective printing. Reuses `sheet.css` table styles |
| `resources.js` | Fills the level table via `buildLevelTable(30)`, hydrates universal actions from `metadata/universal-actions.json` (`loadUniversalActionsMeta` + `compendium.getEntry` + `condenseRuleHtml`), and wires the Print button (toggles `.no-print` on unselected sections, then `window.print()`) |
| `print-resources-dialog.js` | Pop-up `<dialog>` to choose which sections (Level values / Formula key / Universal actions) to print; remembers the choice in `sessionStorage` (`resources.print.sections`) |
| `resources.css` | Universal-action layout and the local print-sections dialog styles |

## `src/feedback/` — feedback submission (players + GMs)

| File | Role |
|------|------|
| `index.html` | Categorized feedback form (problem/stuck/wrong/missing/feature/different) with optional area/severity/contact; links to GM stats when a GM session exists |
| `feedback.js` | Reads session role + app version, validates, and POSTs via `submitFeedback`; `aria-live` status + offline notice |
| `feedback.css` | Form layout reusing hub shell + editor variables |

## `src/character/` — document model & persistence

| File | Role |
|------|------|
| `model.js` | `createCharacter`, schema version, identity/sheet/selections; point-buy cost model, `pointBuyIssues`, and `autoPointBuy` budget allocator (shared by quick-build and Attributes step). Grant categories live on `selections.grantSlots` (`racePowers`, `raceFeats`, `classPowers`, `classFeats`) |
| `store.js` | `localStorage` multi-character list |
| `io.js` | Export/import `{Name}_{level}.json` filenames and parsing |
| `sheet-bridge.js` | Maps character document → sheet field IDs. Initiative Misc on the sheet is the handwritten extra plus class, feat, background, and theme bonuses. Defense ability boxes use the higher modifier; heavy armor leaves AC ability at 0. Print fields combine grant categories: racial powers, class powers (granted plus chosen), and feats (race, class, and chosen) |
| `tutor.js` | Ability/skill bonuses, choice groups, race bonus choices, 4e stacking, and level-up ability score increases (`ASI_PAIR_LEVELS`/`ASI_ALL_LEVELS`, draft until `confirmLevelIncreases`, `pendingAbilityIncreaseLevels`) |
| `race-subraces.js` | Core/subrace map helpers and base-race filtering; runtime map is hydratable from the normalized `race_subrace` table (`setSubraceMap`/`hydrateSubracesFromProvider`), defaulting to `metadata/race-subraces.json` |
| `race-replacements.js` | Curated subrace→base trait/power replacement overrides (`getCuratedReplacements`), loaded from `metadata/race-replacements.json`; merged with the auto-parsed replacements and hydratable from the `race_replacement` table |
| `monster-fluff.js` | Curated race→monster flavor map (`getCuratedMonsterRefs`), loaded from `metadata/race-monster-fluff.json`; drives the monster-races lore lookup (supports `monsterIds`/`monsterNames`/`disabled`) |
| `race-parse.js` | Parse race HTML → mechanics, flavor fold, compact notes, grants; ability bonus picker (combo `<select>` for "any one ability", buttons for limited choices) plus `renderRaceAbilityChoicesHostHtml` for the choice panel above the preview (a two-option bonus shows the fixed line, then the two bonuses in columns with the word or; after a pick, "You did choose at 1st level" names the selected bonus and the summary lists the fixed bonus and that bonus; any-one-ability stays a dropdown with its continue prompt); `parseGenasiManifestations` reads each elemental manifestation into a short bonus line, the power name, water breathing, a resistance with its 11th- and 21st-level amounts, and a saving-throw bonus; the chosen line replaces the choose-one sentence in the Racial Traits fold and the power name is a new-window link; `parseGenasiManifestationBonuses` still returns the always-on benefit with the power clause removed; manifestation resistances are left out of the race-wide resistance scan; `extractPowerFlavorSentence` reads a power's opening flavor line for the manifestation detail box; structured trait parsers (`parseRaceLanguages`/`parseRaceResistances`/`parseRaceSenses`/`parseRaceTraits`/`parseSpeedSquares`, `getRaceStructuredTraits`) + formatters; subrace replacement parsing (`parseRaceReplacements`, `resolveReplacedBaseItems`) that suppresses replaced base trait rows + grant folds in the combined preview; `extractMonsterFlavorFolds` pulls lore-only prose (strips stats/powers/tables) from a related Monster entry into a collapsed fold; renders descriptive traits in one collapsed "Racial Traits" fold (ability choice stays visible) and a per-power ability `<select>` inside racial-power grant folds |
| `power-ability-parse.js` | `parsePowerAbilityOptions(entry)` — detects an attack-line ability "or"-list (e.g. "Strength, Dexterity, or Constitution vs. AC") or a `Special:` "choose ... as the ability score" clause (Dragon Breath); `parsePowerDamageOptions(entry)` — detects a "damage type: acid, cold, fire, lightning, or poison" choice list. Both return the offered keys/types |
| `grant-slots.js` | Categorized race/class/theme grant slots (`writeGrantGroup`, `syncGrantSlotsFromIds`), including Theme Feats. The sheet mirror renders them read-only. Race, class, and theme steps add or remove their own groups |
| `race-selections.js` | Race step validation, build/bonus choices, grant sync; Watersoul and Windsoul swap the second ability to Constitution or Intelligence while keeping Strength (`genasiAbilityBenefitModel`, `applyGenasiManifestationAbilities`); subraces are optional (`validateRaceStep`/`raceSubraceComplete` treat any set `raceId` — a subrace or the base race chosen via "None" — as complete), `setRacePowerAbilityChoice`/`setRacePowerDamageChoice` (per-power ability + damage picks, recorded as required reqs and annotated in notes e.g. `Dragon Breath (Dexterity, fire)`, enforced by `validateRaceStep`), `applyRaceTraitsToSheet`/`clearRaceTraitsFromSheet` (write Languages, Resistances, Special Senses, Speed, and Saves with manual-vs-derived precedence, including the chosen Genasi manifestation's water breathing, resistance, and saving-throw bonus; a bold racial defense bonus goes in defense Misc and is not applied twice; Bonus Skill sets `selections.raceExtraTrainedSkills`; the human bonus at-will sets `selections.raceExtraAtWill`); drops base power/feat grants and trait note lines a subrace replaces (`collectRaceGrantIds`/`syncRaceNotesAndGrants` honor the replacement set) |
| `background-parse.js` | Parse background HTML (iws.mx inline skills + raw narrative), preview fold, skill picker, compact notes |
| `background-selections.js` | Background associated-skill +2/+1 choices and step validation |
| `background-effects.js` | HP substitute, initiative misc, and other composable background effects |
| `background-effect-selections.js` | Persist HP-substitute ability choice on character |
| `background-grants.js` | Powers (`power123`) and feats (`feat123` or "you gain the … feat") from the selected background. Computed when the Powers or Feats step, or the collection, is built |
| `class-effects.js` | Flat initiative and skill bonuses from granted class features (conditional sentences skipped; curated override only when the class has no feature section); feat initiative such as Improved Initiative +4; composes background + class + feat |
| `class-parse.js` | Parse class HTML (traits, builds, italic class skills, build suggested skills and starter power names, CLASS FEATURES blocks, embedded `featN` grant ids). A "Skill or Skill" trained line is one required choice (`orSkills`), not two fixed skills. A build with no Class Feature line still grants the matching Presence. The chosen presence is listed with the other granted features |
| `class-selections.js` | Class build/trained-skill choices, suggested-skill seeding, recommended power/feat resolution (metadata + compendium name lookup), recommended ability priorities from class Key Abilities, class-feature grants only (`classPowerIds` / `classFeatIds` from CLASS FEATURES links + `class-feature-powers.json`, plus Ritual Caster when the class text says Ritual Casting; suggested picks stay in slots), sheet sync; persists class HP params and recomputes Max HP for the current level; `applyHybridClassStats` merges two normalized classes (PH3) into sheet HP/surges/speed and persists `selections.hybridMerged` |
| `hp.js` | Max HP helpers: `computeMaxHp` (`classBase + CON/substitute + (level − 1) × hpPerLevel`), `computeLevel1MaxHp`, `getClassMaxHpAt1`, `getClassHpPerLevel`, derived-bonus shape (initiative is background + class + feat + theme), `initiativeHandMisc`, `sheetInitiativeMisc` (the Misc box total), HP-substitute tutor hint; HP resolution prefers `selections.hybridMerged` when hybrid mode is on |
| `equipment-selections.js` | Equipment inventory instances, body-slot equip/unequip/swap, legacy `equipmentIds` migration, gold field shape, `clearAllEquipment`; per-instance `level` and magic `enhancement` (`setEquipmentItemEnhancement`, +1/+2/+3); shields equip to off hand; `getEligibleSlotsForEntry` prefers the normalized `item.slot` (neck/head/arms/…) and falls back to name/type heuristics |
| `feat-grant-scan.js` | Shared feat scan: `feat123` ids and "you gain the … feat" names, resolved to a compendium feat. A sentence with if, when, whenever, unless, or while is skipped |
| `item-feat-grants.js` | Feats granted by every inventory item, equipped or not |
| `item-power-grants.js` | Powers from inventory items (equipped or not): linked `power123` ids, and inline powers. A `Power ✦ Encounter` heading such as Hungry Spear uses the item name. A printed card such as Hand of Salzacas (`h1 class=dailypower`) keeps that name, and the level span is dropped. Consumable, weekly, monthly, and healing-surge usages stay as written, including Consumable Utility. Reads `item_power` when that table exists and parses the item body when it does not. Inline rows link to the item entry and stay out of the power search |
| `equipment-stats.js` | Parse compendium equipment entries. Armor and shield stat blocks are read after tags are stripped (`AC Bonus` / `Shield Bonus` / `Check` / `Speed`). A missing number stays 0. A shield bonus applies to AC and Reflex: light shield is +1, heavy shield is +2 with check −2. Chainmail is +6 / check −1 / speed −1. The name table is the fallback when the block has no number. Prose such as "grants +7 AC at levels 6–10" is not the armor bonus. `magicTableDefenseBonuses` reads a magic-item table plus `Enhancement Bonus:` for the equipped level. `printedBonusesAtLevel` reads `Level 12: Gain a +2 item bonus` (and `or higher`) and does not use the generic +1-per-five-levels formula. Conditional phrases (against, while, when, if) stay off the defense columns. `getDefenseEnhancementInfo`/`enhancementFromLevel` still cover an Amulet of Protection that has no table. `parseDefenseBonuses`, `stackDefenseBonuses`, and the magic +1/+2/+3 helpers are unchanged |
| `equipment-sheet-sync.js` | Push equipped gear into sheet defenses, speed, armor check, and mirror attack lines. Armor and shields use `getEquipmentStats` even when `armor_stats` has a row, until that table is rebuilt. The Armor column is the armor bonus only. A shield bonus goes to misc2. Enhancement stays in enh. The printed armor speed penalty (chainmail, scale, and plate are −1) is written to Speed — Armor even when the class is proficient. Named bonuses of the same type do not add. The melee/ranged line `enh` shows the higher of the weapon's and the implement's bonus |
| `starting-equipment.js` | Level-1 kit resolve/apply (`resolveStartingKit`, `applyStartingKit`, `getRecommendedStartingKitMeta`); auto-seed on create; force-apply for recommend button |
| `bonus-stacking.js` | Same-type bonus stacking (highest per type) |
| `power-card-values.js` | Per-character attack/damage math for printable power cards: `buildPowerCardContext` (ability mods, half level, synced weapon proficiency, and per-source magic enhancement: `weapon-melee-enh`/`weapon-ranged-enh`/`implement-enh`), `attackTotalFor` (half + ability + weapon proficiency + enhancement + inline bonus), `damageModFor` (ability + enhancement), `abilityKeyFromName`, `formatSigned`. Weapon powers use the weapon's enhancement (per line), implement powers use the implement's |
| `hybrid-merge.js` | PH3 hybrid-character combination from two normalized class records: HP/surge math, combined skills (any three), armor/shield proficiency intersection + weapon/implement union, `hybridPairAllowed` (no two subclasses of one class), `hybridPowerCoverage` (one power of each type from both) |
| `monster-parse.js` | Parse monster listing + stat-line HTML → combat stats, abilities, skills, resistances, powers, traits; `resolveMonsterSpawnStats` for GM spawn |
| `feat-parse.js` | Parse feat listing, prerequisite atoms, skill/ability bonuses, grants (Ritual Caster), benefit text |
| `ritual-parse.js` | Ritual listing; `extractRitualIdsFromHtml` for class ritual grants |
| `path-parse.js` | Paragon path, epic destiny, and theme listing passthrough (name, prerequisite, source book) |
| `theme-parse.js` | Theme body HTML: level 1/5/10 features, embedded powers, flavor fold, preview; picker row benefit (`formatThemePickerMeta`: skills, initiative, level 1 attack/utility/feature). `readThemeFeatureGrants` / `collectThemeGrants` lift feats, alchemical formulas, saving throws, and ability bonuses out of unlocked feature text. The preview highlights those bonuses and links a resolved feat or power with ↗ (`theme-entry-link`: the arrow and the name stay on one line, and a power's level note stays beside that link) |
| `theme-selections.js` | Theme validation (warns when a saved theme fails a known prerequisite and does not clear it), unlocked skill, initiative, and ability bonuses, saving-throw lines on Saves, starting-power grant (`grantSlots.themePowers`), theme feat grant (`grantSlots.themeFeats`), formula and alternate-ritual choice slots, stored `selections.themePrerequisite` |
| `reference-parse.js` | Trap/companion/deity/disease/poison/glossary listing + `extractCompendiumLinks` for `entry_links` |
| `party-loader.js` | Loads party JSON for GM console |

## `src/playlist/`

| File | Role |
|------|------|
| `index.html` | Top of playlist UI (Tailwind) |
| `playlist.js` | Loads `src/party/`, sorts, highlights top row, opens sheet |

## `src/editor/`

| File | Role |
|------|------|
| `index.html` | Generator: gate (load) → post-load (Edit character, Level up, Create new) → wizard (Tailwind + editor.css) |
| `editor.js` | Gate modes, `creationFlow` / `builderFlow`, post-load actions, compendium pickers, link index init. Loading a character rewrites race resistances, senses, and saves from the current race entry |
| `post-load.js` | Level-up XP gate (`canLevelUp`, tooltip text) and retraining builder entry index |
| `editor.css` | Editor layout, race step, sheet-mirror tabs (resizable body: `height: max(40vh, 220px)`, `resize: vertical`), `.sheet-mirror-print` header button, compendium hover cards |
| `collapsible-chevron.js` | Shared SVG chevron for collapsible editor panels (sheet mirror, character collection) |
| `sheet-mirror.js` | Persistent wizard character-sheet mirror: tab UI, payload sync, collapse state; adds `sheet-mirror-field--total` class for flagged result fields; Collection tab shows read-only Race Powers, Race Feats, Class Powers, Class Feats, Theme Powers, and Theme Feats slots; renders a top-right **Print sheet** button in the mirror header (via the `onPrintSheet` callback) that opens the populated scalable sheet in a new tab |
| `sheet-mirror-fields.js` | Mirror field manifest grouped into tabs (Identity, Combat, Skills, Attacks, Collection grant slots, …). Defense rows show one `10 + ½ Lvl` box (the total already counts that once) and a readonly MISC 2 box for the shield and other item bonuses. Ability, enhancement, and MISC 2 are readonly. Skill total, ability, armor, and the global armor penalty are readonly; Misc stays the typed column |
| `skills-table.js` | Shared skills table markup and handlers; class-skill trained checkboxes reflect build suggested skills. Number cells hide stepper arrows. Total, ability, armor, and the global armor penalty are read-only for the user; only Misc accepts typing (a non-zero Misc value stays locked) |
| `print-cards-dialog.js` | Native `<dialog>` shown when clicking "Print cards": per-category checkboxes (Powers/Feats/Rituals — universal actions are excluded; they live on the Resources page) limited to categories the character has; remembers the last selection in `sessionStorage` (`editor.printCards.categories`); resolves to the chosen keys or `null` on cancel |
| `steps/race-step.js` | 3-phase race picker, bonus/build choices (no source filter on build choices), grants, linked preview; build choices and the racial ability-score choice sit above the race preview, immediately after the race is confirmed; the subrace list shows a "None (play the base race)" option first so subrace-bearing races can be played without one (subraces are optional); build decisions with >6 options render as a compact combo `<select>`; the Genasi manifestation combo has no compendium link — after a choice, a read-only bulleted list shows the power flavor, the static benefit, and the power name followed by the word Power; Dragonborn radios keep one ↗ per option; for monster races with no own flavor, pulls lore-only folds from the matching Monster entry (exact name match + `metadata/race-monster-fluff.json` overrides) |
| `steps/class-step.js` | Class picker with structured preview, build/trained-skill choices, granted class-feature list with hover cards, notes/sheet sync; **Hybrid class** checkbox hides hybrids by default, lists only hybrids when on, and reveals a second full-width picker (shared source filter) so two hybrid classes can be stored (`selections.classHybrid`, `selections.hybridClassIds`); second-class rule merging deferred |
| `steps/background-step.js` | Background picker with structured preview, skill bonus choices, notes sync |
| `theme-prerequisite.js` | Eligible vs All, setting groups, and the race / fey origin / class / alignment / skill / spellbook checks |
| `steps/theme-step.js` | Theme picker after Background: prerequisite filter, setting group, source combo, search, benefit on each row, sectioned preview (features, powers, description). Feat and power names in the preview link to the compendium entry in a new window |
| `steps/power-step.js` | Class power slots + shared combobox (clear-on-focus search); the list is the slot's level and lower (same type), not higher levels; each type heading (At-Will, Encounter, Daily, Utility) shows filled vs available slots, e.g. At-Will (2 of 2), and slot labels stay level + type only; compendium open link (↗) on filled slots; type badge on list rows; **Recommended powers for this class** button; source combo filter above picker. Below the picker, read-only **Race**, **Class**, **Background**, **Theme**, and **Items** powers. The compendium link stays on the name line. Usage (At-Will, Encounter, Daily, Utility) is text in the box. Item rows name the power and the item, whether or not the item is equipped |
| `feat-prerequisite.js` | Feat eligibility, including the class-name checkbox filter (`requireClass` / `featRequiresClass`) |
| `steps/feat-step.js` | Feat slots grouped by tier. Source filter, then a class-name checkbox that keeps feats naming that class. When that checkbox is on, the picker loads the full feat pool (~3,500) so later alphabet names are not cut off by the eligible 500-cap. Feat picker search shows only when more than five feats remain. Name list beside the compendium entry; choosing a row fills the active slot. Feats above the character's level are hidden. **Recommended feats for this class** button. Compendium open link (↗) on filled slots. Read-only **Race**, **Class**, **Background**, **Theme**, and **Items** feat sections sit under the slots and are omitted from the picker. The link stays on the name line. Item feats include unequipped inventory |
| `steps/grant-section-html.js` | Read-only grant section markup shared by the power and feat steps. Rows are not buttons. The compendium link is on the name line. For powers, usage is the second line inside the box, not a heading |
| `steps/equipment-step.js` | Equipment inventory + body-slot equip UI; auto-seeds level-1 starting kits on first visit during **create** flow; **Recommended equipment** button (level 1) force-applies build kit; syncs sheet/mirror on equip changes; category tabs; source combo + combobox picker; manual gold (gp) field; inline **Item level** control on equipped level-scaled defense items (Amulet of Protection) shows the selected level's bonus (for example +1 Fort, Ref, Will); when two equipped items share the same bonus type on one defense, each shows a red exclamation whose tooltip says only the highest is used; inline **Magic bonus** selector (None/+1/+2/+3) on equipped base weapons/armor/implements (shows derived name "+2 Chainmail", item level, and price) |
| `picker/picker-source-combo.js` | All + source-book dropdown filter (race, class, theme, power, feat, equipment); opt-in "released on/before" date filter (`showDate`) with `resolveSourceBooksByDate(dateMap, cutoff)` (used by the GM Workshop duplicate picker) |
| `choice-guide.js` | Sequential pending-choice highlight, scroll, and focus (race + class steps) |
| `steps/race-grants-panel.js` | Racial power/feat tile cards on race step; per-power ability `<select>` for powers offering an ability-score choice and a per-power damage-type `<select>` for powers offering a damage choice (persist `selections.racePowerAbilityChoices` / `selections.racePowerDamageChoices`) |

## `src/shared/`

| File | Role |
|------|------|
| `escape-html.js` | Shared HTML escaping for GM/party cards |
| `imperial-metric.js` | Height/weight metric helpers for race preview |

## `src/data/`

| File | Role |
|------|------|
| `compendium.js` | SQLite/stub compendium provider |
| `compendium-link-index.js` | Longest-first compendium name index for editor tooltips |

## `src/ui/`

| File | Role |
|------|------|
| `compendium-links.js` | Link compendium terms in plain text and HTML previews; text already inside a link is left alone |
| `compendium-hover-card.js` | Floating hover card for `.comp-link` terms; class-feature links use a registered inline body when the feature is not its own compendium entry |
| `compendium-entry-url.js` | Build the standalone compendium entry-viewer URL (`entry.html?id=`) |
| `condense-rule-text.js` | `condenseRuleHtml(entry)` strips flavor prose, `publishedIn`, and a duplicate title. It keeps powerstat lines, ritual stats, and Effect/Hit/Benefit lines even when the compendium tagged those lines as flavor. |

## `src/print/`

| File | Role |
|------|------|
| `cards.html` | Printable rule-cards page shell (toolbar + grid; links `cards.css`; its own `@page` is A4) |
| `cards.js` | Cards page entry. Reads the `editor.printCards` handoff and calls `renderRuleCards` |
| `rule-cards.js` | Shared card renderer. One condensed tile per power, feat, or ritual. An item power that has no compendium entry uses its stored body, condensed the same way. Power tiles that come from a compendium entry are personalized via `power-card-values.js` (attack to-hit and damage modifier). Feat tiles use the same card at a shorter minimum height. The sheet print asks for powers and feats |
| `cards.css` | Card grid and frequency accents (at-will / encounter / daily). Two columns. Power cards are at most four per page (`min-height` about 124 mm). Feat cards (`.rule-card--feat`) use about 60 mm so more fit. Long cards grow instead of clipping. Calculated numbers are black. Page size is A4 on the cards page and on the sheet |

## `src/encounter/`

| File | Role |
|------|------|
| `combat-helpers.js` | Static/total initiative, sort combatants, apply roll |
| `actor-stats.js` | Inline HP/defenses/abilities read-write for encounter cards |
| `rewards.js` | Apply XP/gold/items to character documents (client + server) |

## `src/gm/`

| File | Role |
|------|------|
| `index.html` | GM console shell (stats + quick-build) |
| `gm.js` | GM console entry: campaign stats, quick-build → editor |
| `campaigns/index.html` | Online campaign management page |
| `campaigns/campaigns.js` | Campaigns page entry |
| `campaigns/encounters/index.html` | Encounter tracker (rest, initiative, rewards) |
| `campaigns/encounters/encounters.js` | Encounters page logic |
| `campaigns/encounters/encounters.css` | Encounters layout |
| `campaigns-panel.js` | Expandable multi-campaign list, create, invite copy, party polling |
| `workshop/index.html` | GM Workshop: category dashboard + homebrew entry editor + Source-dates dialog |
| `workshop/workshop.js` | Workshop page: GM slug, category list, entry CRUD, Source-dates editor (`getSourceBookDates`/`saveSourceBook`) |
| `workshop/workshop.css` | Workshop dashboard grid, editor + source-dates dialog layout |
| `workshop/entry-editor-dialog.js` | Entry editor modal with live compendium-parity preview; duplicate picker has the source + "released on/before" date filter |
| `workshop/category-columns.js` | Listing column defs per compendium category (PROJECT.md §5.2) |
| `feedback/index.html` | GM feedback statistics + management page (gated on a GM session) |
| `feedback/feedback-admin.js` | Loads stats + entries via `feedback-api.js`; filter, change status, delete (GM only) |
| `feedback/feedback-admin.css` | Stats grid + entry list/card styles with per-category accent |
| `workshop/render-entry-preview.js` | Shared preview renderer for Workshop and compendium detail |
| `gm.css` | GM console styles |

## `src/game/`

| File | Role |
|------|------|
| `index.html` | Game editor shell (roster + combat tabs) |
| `game.js` | Legacy encounters UI; imports `src/encounter/combat-helpers.js` |
| `game.css` | Game editor layout |

## `src/data/`

| File | Role |
|------|------|
| `sqlite-probe.js` | Decides whether `/data/alter_ego.db` is the real database. A HEAD or a compressed Range response can have an empty body; an octet-stream response still counts. An HTML page does not |
| `compendium.js` | `CompendiumProvider`: stub/SQLite + merged homebrew via `/api/homebrew`; normalized-first read methods (`usesNormalized`, `getRaceSubraceMap`, `getNormalizedClass`, `listNormalizedPowers`, `listItemPowers`, `getNormalizedItemStats`, `getNormalizedRaceTraits`, `getPowerAbilityOptions`, `getPowerDamageOptions`, `getSourceBookDates`, `listAlchemicalItems`) with parse fallback; power filtering uses the normalized `power` table when present. `listItemPowers` returns null when `item_power` is absent. SQLite detection uses `sqlite-probe.js` so a zstd-compressed Range check does not leave the editor on sample data |

## `src/party/`

| File | Role |
|------|------|
| `README.md` | How players export and GM copies files here |
| `index.json` | Auto-generated file list (`npm run party:index`) |
| `Sample_Fighter_1.json` | Example party character export |
| `*.json` | Player character exports (excluded from git index except samples) |

## `tools/importer/`

| File | Role |
|------|------|
| `README.md` | JSONP → SQLite pipeline spec (implementation external) |

## `tools/normalize/`

| File | Role |
|------|------|
| `normalize.mjs` | Compendium ETL: reads denormalized `entries`, writes normalized tables into the same SQLite file; reuses existing parsers (race, class, power, item, item inline powers, background, monster, feat, ritual, path, reference); emits `normalize_warnings`. Schema version 2. Flags `--src`/`--out`/`--from-stub`/`--report`/`--if-exists`. Scripts: `npm run normalize`, `npm run normalize:stub` |
| `schema.sql` | Normalized table DDL (`source_books`, `race*`, `class*`, `power`, `item`/`item_level`/`item_power`/`armor_stats`/`weapon_stats`, `background*`, `norm_meta`, `normalize_warnings`) |

## URLs (dev server `npm start`)

| Path | Page |
|------|------|
| `/src/` | Home hub |
| `/src/sheet/` | Character sheet |
| `/src/editor/` | Character generator |
| `/src/playlist/` | Top of playlist |
| `/src/gm/` | GM console |
| `/src/gm/campaigns/` | Online campaign management |
| `/src/gm/campaigns/encounters/` | Encounter tracker (initiative, rewards) |
| `/src/gm/workshop/` | GM Workshop (shared homebrew compendium entries) |
| `/src/gm/feedback/` | GM feedback statistics + management |
| `/src/feedback/` | Feedback submission form (players + GMs) |
| `/src/game/` | Legacy game editor |
