# Tests

**Last updated:** 2026-12-14

## Second reference character (old builder PDF)

Source: `D:\Downloads\4echar_2ndref.pdf` (three image pages). This character is a test reference. It does not replace El Tonnaz Marines. It was **not saved** on the live campaign. This browser's editor has El Tonnaz Marines only as a local character (`campaignId` null). The GM page lists no campaigns, and the player session is absent. The API saves a character only with the player token. No second campaign was created.

The generator fixes for Human (Heroic Effort, bonus skill, defense Misc) and for a class "X or Y" trained skill need a Coolify deploy of `main` before the live wizard can store them. After that deploy, open the existing campaign as a player, then create the character below. `/api/health` should report `"compendium":"sqlite"`.

### What the sheet supports

Level 4 Human ranger, two melee weapons. Point-buy before race and level bonuses, 22 points: Strength 18, Constitution 13, Dexterity 10, Intelligence 8, Wisdom 13, Charisma 10. Human +2 Strength. Level 4 increases +1 Strength and +1 Wisdom. Final scores 21, 13, 10, 8, 14, 10.

Trained skills: Acrobatics, Athletics, Dungeoneering, Endurance, Perception, Stealth. That is the ranger or-choice (Dungeoneering, not Nature), four more class skills, and the human bonus skill.

Hit points 53, bloodied 26, surge value 13, surges 7. Speed 5 (base 6, armor −1). Initiative 2. Armor Class 18.

### Selectable after the generator fix

| Sheet line | Compendium | Where it goes |
|------------|------------|----------------|
| Human, +2 Strength | race7 | Race and ability choice |
| Heroic Effort | power13213 | Human power choice, not a class slot |
| Ranger, two melee weapons | class5 | Class. Hunter's Quarry is a class feature in the ranger text, not a power slot |
| Iron Wolf Warrior, Iron Wolf Charge | theme885, power14312 | Theme. The starting feature says you gain that power |
| Twin Strike | power87, PHB | Level 1 at-will |
| Shield of Blades | power7390, PHH:S2 | Level 1 at-will |
| Off-Hand Strike | power2595, Martial Power | Level 1 encounter |
| Jaws of the Wolf | power851, PHB | Level 1 daily. The daily banner on the PDF is this card |
| Begin the Hunt | power10605, Martial Power 2 | Level 2 utility. Daily Utility is a utility slot |
| Chainmail | armor4 | Inferred from armor +6, check −1, speed −1. The ranger text does not include chainmail proficiency. Do not add Armor Proficiency: Chainmail |
| Magic bastard sword +1 | weapon3621 | Main weapon. The +1 is the magic bonus, not a separate item |

Name to use when the campaign is open: two ASCII Spanish words, no accents and no ñ, chosen at that moment. Player name: Reference.

### Present, but the generator cannot store it

| Sheet line | Why it stays off the character |
|------------|--------------------------------|
| Wolf's Rend (power14314) | Printed on Iron Wolf Warrior. It is not a ranger power, and the theme does not say "you gain" that power. The level 3 ranger encounter slot stays empty. See B-053 |
| Human bonus feat | The race grants it. No feat slot exists for it, and the PDF names no feat. See B-052 |
| Fortitude feat column +2 | Fortitude is 21. After half level, Strength, ranger +1, and the human +1, two points remain in the feat column. The Feats section is blank. Those two points stay off the character. Expected Fortitude after the human bonus is 19 |

### Not on the sheet

Do not invent these: character name, gender, age, height, weight, alignment, deity, company, gold, languages (including the extra human language), background, the written class-feature list, every feat name, the off-hand weapon's name, and armor or neck item names beyond the inferred chainmail. The +1 on Fortitude, Reflex, and Will Misc is the human racial bonus, not an Amulet of Protection. The Amulet of Protection would be an enhancement column, and those columns are empty.

### Expected sheet after the deploy, without the unknown +2

Fortitude 19 (10 + half level 2 + Strength 5 + ranger 1 + human 1). Reflex 14. Will 15. Armor Class 18 if chainmail's +6 is applied. The PDF Fortitude of 21 is two higher because of the unnamed feat bonus.

## Automation status

| Area | Status | Command / tool |
|------|--------|----------------|
| Security & input (online API, files, XSS) | **Automated** | `npm test` or `npm run test:security` |
| Campaign API smoke | **Script** | `npm run test:api` |
| Unit tests | **Node test runner** | `tests/*.test.mjs` (no extra devDependency) |
| Web build | **Script** | `npm run build:app` (runs `normalize --if-exists` then post-build) |
| Compendium normalize | **Script** | `npm run normalize` (real DB), `npm run normalize:stub` (dev DB from JSON stub) |
| Compendium not in Git | **Script** | `npm run check:legal` |
| Desktop app | **Manual** | `npm run tauri:dev`, `npm run tauri:build` (requires Rust) |
| PDF export | **Manual / script** | `npm run pdf`, `npm run pdf:levels` |
| Sheet print fit | **Script** | `npm run check:sheet` — dense level-10 sheet, A4 page, values at least 8pt |
| Party index | **Dev script** | `npm run party:index` |
| Player pack | **Legacy dev** | `npm run pack:player` |

## Automated security suite (`npm test`)

Runs tests across `tests/*.test.mjs`. Spawns a temporary campaign API (isolated SQLite) for integration checks.

| File | Covers |
|------|--------|
| `tests/api-security.test.mjs` | SQL injection in names/IDs, auth (401/403/404), token roles, oversized body (512 KB), DB survives injection |
| `tests/validate-character.test.mjs` | Server + client validation, API requires `id` |
| `tests/character-io.test.mjs` | Export filename sanitization, import validation |
| `tests/party-loader.test.mjs` | GM **file picker** and **folder/text import**: bad JSON, malicious filenames, XSS in fields, `__proto__` |
| `tests/gm-campaign-registry.test.mjs` | GM localStorage campaign registry: add, list, dedupe, corrupt storage |
| `tests/html-escape.test.mjs` | Shared `escapeHtml`, GM card markup simulation |
| `tests/race-subraces.test.mjs` | Subrace parent map, base-race filtering |
| `tests/race-parse.test.mjs` | Race mechanics parsing, metric conversion, notes text, Genasi ability panel (fixed bonus, then Constitution or Strength in columns; after a pick, the level-1 confirmation and the applied summary), Genasi manifestation short lines (bonuses, power name, water breathing, scaled resistance, saves) and the Racial Traits power link |
| `tests/post-load.test.mjs` | Post-load: XP threshold for level up, tooltip copy, retraining builder start step |
| `tests/character-collection.test.mjs` | Class grant collection; Warlord Class grants are feature powers only (Inspiring Word), not suggested at-wills such as Commander's Strike; granted race and class powers stay in their own notes and out of the chosen-powers note. Theme powers, unequipped item powers, and background and item feats are in the collection. Theme powers stay out of the chosen-powers note. A conditional "you gain the … feat" sentence is ignored |
| `tests/grant-slots.test.mjs` | Categorized race/class grant slots, class feat ids, name retention, read-only mirror slot section |
| `tests/power-card-values.test.mjs` | Printable power-card math: ability-name mapping, signed formatting, full to-hit (half level + ability + weapon proficiency + enhancement + inline bonus), implement omits proficiency, weapon/implement enhancement folded into attack+damage per source, damage modifier, proficiency defaults to 0 when unsynced |
| `tests/race-selections.test.mjs` | Race build decisions: powers granted only after the choice; all 13 Genasi manifestations; Watersoul and Windsoul ability swap (Strength, then Constitution or Intelligence in columns) with the fixed bonus shown before the pick and the chosen bonus in the summary; chosen manifestation writes Water breathing, Resistances, and Saves, and keeps a handwritten resistance; a saved list of every Genasi resistance is cleared for Watersoul |
| `tests/ritual-selections.test.mjs` | Ritual caster detection, slots, granted rituals |
| `tests/power-filter.test.mjs` | Power slot match: same type, slot level and lower, higher levels excluded |
| `tests/power-selections.test.mjs` | Power slots by level; level-1 at-will labels have no per-slot counter; legacy migration, prune, and validation |
| `tests/feat-prerequisite.test.mjs` | Feat prerequisites; feats above the character's level are hidden; the class checkbox keeps only feats that name that class |
| `tests/tutor-bonus-table.test.mjs` | Tutor bonus table rendering; ability score increases and point-buy bases apply only after confirm |
| `tests/compendium-entry-url.test.mjs` | Compendium entry URL building/parsing |
| `tests/sqlite-probe.test.mjs` | Database probe: empty octet-stream HEAD or Range still counts; HTML and a non-sqlite body do not |
| `tests/background-parse.test.mjs` | Background iws.mx HTML parsing, skill +2/+1 picker preview, Cult Survivor fixture |
| `tests/theme-parse.test.mjs` | Theme level 1/5/10 features, Dark Sun feature heading, level-gated skill bonuses, conditional sentence skipped, starting-power source match, picker row benefit. Alchemist feat and formula slots by level, Callidyrr Dragoon feat and skills, Werebear save line (power-body text ignored, racial save kept), Sorcere Adept feat or two ritual slots, theme ability score, preview ↗ link |
| `tests/theme-prerequisite.test.mjs` | Theme eligibility (race, fey origin, class, alignment, Diplomacy, spellbook), setting groups, warning that keeps the selection |
| `tests/background-effects.test.mjs` | HP substitute, initiative misc, effect validation and sheet sync |
| `tests/class-effects.test.mjs` | Class-feature static initiative (Tactical Warlord Combat Leader +2; action-point sentence ignored; Canny Leader replaces it), Improved Initiative +4 stacking to 6 without double-counting Misc, additive class+background composition |
| `tests/skills-table.test.mjs` | Skills table markup and field maps: every number cell except Misc is read-only; Trained stays a checkbox. Athletics has an armor-penalty cell |
| `tests/sheet-print.test.mjs` | Printable sheet power index grouping (Consumable Utility stays under Consumable; Daily Utility stays under Utility), payload, Initiative Misc includes feat and class bonuses, defense ability uses the higher modifier (heavy armor leaves AC at 0), and no editable fields on the sheet page |
| `tests/class-parse.test.mjs` | Class HTML traits, builds, and CLASS FEATURES grants (Tactical keeps Combat Leader and lists Tactical Presence; Insightful replaces Combat Leader; a trailing period is stripped from the last build name; feature names are hover links) |
| `tests/background-prerequisite.test.mjs` | Background race prerequisite filter modes |
| `tests/equipment-selections.test.mjs` | Equipment inventory, equip/unequip/swap, slot eligibility (shields → off hand), legacy migration |
| `tests/item-power-grants.test.mjs` | Inventory items that link a power or print an inline power, equipped or not; powerless items ignored. Hungry Spear uses the item name, Encounter, and Standard Action. Hand of Salzacas keeps its own card name. Consumable Utility stays Consumable Utility. A heading that only links `power123` is not a second power. Stored `item_power` rows are used instead of the item HTML. The item row names the power, keeps the compendium link on the name line, and shows usage in the box. Empty section omitted. Powers and Feats grant sections stay in race, class, background, theme, items order |
| `tests/starting-equipment.test.mjs` | Level-1 kit resolve/seed; create-only gate; `getRecommendedStartingKitMeta`; `clearAllEquipment`; `applyStartingKit` force re-apply; sheet fields after seed |
| `tests/equipment-sheet-sync.test.mjs` | Real compendium fixtures in `tests/fixtures/item-bodies.json` (Chainmail +6, Light Shield +1 AC and Reflex, Heavy Shield +2 AC and Reflex, Cloth not replaced by the chainmail override, Scale +7). Belt of Vigor at level 12 is +2, not the generic +3. Amulet table bonuses at levels 1, 7, and 11. Chainmail + light shield + magic +1 files Armor 6, Enhancement 1, AC MISC 2 = 1, Reflex MISC 2 = 1, Speed armor −1, and a stale normalized +2 shield is ignored. Scale on a proficient fighter also files Speed armor −1. Conditional bracers do not add to AC. Also: name fallback, shield in MISC 2 rather than Armor, Amulet Fort/Ref/Will, stacking, magic weapon/armor/implement enhancement |
| `tests/defense-formulas.test.mjs` | `defenseAbilityMod` (higher of two ability mods per defense); feeds defense total (FORT level-3 example = 18) |
| `tests/combat-helpers.test.mjs` | Encounter initiative: static, total, tie-break sort; printed monster defenses without `10 + ½level` inflation |
| `tests/encounter-rewards.test.mjs` | GM rewards POST; encounter phase PATCH; player token rejected |
| `tests/homebrew-api.test.mjs` | Homebrew CRUD API; GM auth; `hbrw_{slug}` SourceBook |
| `tests/feedback-api.test.mjs` | Feedback API: public `POST` + validation (required fields, category/area enums, length caps), GM-only `GET`/`GET /stats`/`PATCH`/`DELETE` (401/403 without GM token), stats aggregation by category/area |
| `tests/homebrew-store.test.mjs` | Homebrew slug validation, id generation, index text |
| `tests/point-buy.test.mjs` | `autoPointBuy` budget allocation: 22-point cap, priority ordering, one-dump-stat rule, unknown-key fallback; `pointBuyIssues` allows a valid set and rejects a second score below 10 |
| `tests/normalize.test.mjs` | Runs the normalizer ETL into a temp DB: tables created, race/subrace split, exact `power_type`, materialized armor/weapon stats, multi-tier `item_level` split (Amulet of Protection → 6 ascending tiers, parent `cost_gp` = lowest tier) + single-level items → one tier, source-book release dates, `norm_meta` counts, monster/feat/ritual stub rows. Hungry Spear is an `item_power` row (name, Encounter, Standard Action, AV2) and is not a `power` row. A Power heading with no usage writes `item-power-no-usage` |
| `tests/monster-parse.test.mjs` | Monster stat-line parsing and spawn stat resolution |
| `tests/feat-parse.test.mjs` | Feat listing, prerequisite atoms, skill bonuses, grants |
| `tests/hybrid-merge.test.mjs` | PH3 hybrid merge: HP/surge math, skills (any three), armor/shield intersection + weapon/implement union, `hybridPairAllowed`, `hybridPowerCoverage` |
| `tests/subrace-hydrate.test.mjs` | `race-subraces.js` static default plus DB hydration via `setSubraceMap`/`hydrateSubracesFromProvider` |

## Browser checks

Manual browser checks run on the live app at `https://alter-ego.apps.masche.at`
after the change is on `main` and the user has redeployed Alter Ego by hand.
This project does not switch to the Server Management workspace. Confirm
`/api/health` reports `"compendium":"sqlite"`. Node tests (`npm test`) stay
local and do not need that deploy.

## Manual test checklist — background step (editor)

On the live character generator, with the full compendium.

- [ ] Pick **Cult Survivor** — preview shows narrative fold, Associated Skills (Arcana, Athletics, Religion), and +2/+1 skill picker
- [ ] Choose **+2 to one skill** and pick a skill — status line and **Background Features** sheet mirror field update
- [ ] Re-open the background step — prior skill choice is restored in preview and mirror
- [ ] Pick **Airspur** — fixed +2 Acrobatics and +2 Diplomacy (no picker); Benefit row visible

## Manual test checklist — race step (editor)

On the live character generator.

- [ ] Race list excludes subraces (Gold Dwarf, Bozak Draconian not in base list)
- [ ] Pick **Dwarf** → subrace picker appears; choose **Gold Dwarf**
- [ ] Pick **Dragonborn** → subrace picker offers **Bozak Draconian** / **Kapak Draconian**; preview title shows `Dragonborn — …`
- [ ] Ability “or” choice (Wisdom vs Strength) blocks **Next** until selected
- [ ] Preview shows Average Height with `· cm` suffix; flavor is collapsed
- [ ] Racial powers appear as tiles; hover shows compendium card
- [ ] Notes linked preview highlights terms; saved JSON notes stay plain text

**Requirements:** Node 20+ (uses global `File` for file-picker tests). API tests need a free local port (~3100–3999).

```bash
npm test              # full suite
npm run test:security # same as npm test
npm run test:api      # quick smoke (existing script)
```

## Manual test checklist — game editor

On the live GM campaign session.

- [ ] GM console → **Game editor** → create encounter
- [ ] **Add monster** → goblin appears; add again → second instance (different name suffix)
- [ ] **Add from party** (link) → player PC appears; **Open editor** is read-only
- [ ] **Add from party** (copy) or **Duplicate** → editable in editor; **Save** returns to game editor
- [ ] **Combat** tab: change initiative/HP → persists after reload
- [ ] `npm run test:api` includes encounter spawn tests

## Manual test checklist — online campaign

On the live site.

- [ ] GM console shows campaign stats (created / active) and **Manage campaigns** link
- [ ] **Campaigns** page (`/src/gm/campaigns/`): create several; names persist; active row shows invite + **Copy link**
- [ ] GM: **Create campaign** → invite URL shown → copy works; character count updates after player **Save**
- [ ] Player: open invite link → lands on player hub → editor shows campaign in status
- [ ] Player: **Save** → no error; GM campaign panel shows character count within ~5 s
- [ ] GM: **Quick-create character** opens the editor
- [ ] `npm test` and `node scripts/test-campaign-api.mjs` pass

## Manual test checklist — character JSON import (editor)

- [ ] Editor: import valid `.json`; broken file shows error (not a crash)
- [ ] Import JSON with odd character names (unicode, quotes) — no script execution in UI

## Manual test checklist — desktop app (optional)

Requires Rust for `tauri:dev` / `tauri:build`. See [README.md](../README.md).

### Role launcher

- [ ] App opens to **I am a player** / **I am the GM**
- [ ] **Remember my choice** skips launcher on next start
- [ ] Works offline (no Tailwind CDN; bundled CSS)

### Player flow

- [ ] **Character generator** — full wizard (Race → … → Equipment)
- [ ] **Export JSON** — native save dialog (desktop) or download (browser dev)
- [ ] **Character sheet** — calculations update; no GM link in toolbar
- [ ] Send file workflow: exported `Name_level.json` is valid JSON

### GM flow

- [ ] Campaign create/invite and quick-build work
- [ ] Game editor **Add from party** lists saved campaign characters

### Release build

- [ ] `npm run build:app` succeeds
- [ ] `npm run tauri:build` produces installer under `src-tauri/target/release/bundle/` (local OS only)
- [ ] GitHub Actions **Build desktop app** → artifacts: `alter-ego-macos-intel-x64`, `alter-ego-macos-apple-silicon`, `alter-ego-windows-x64`

## Manual test checklist — live site

### Role launcher (`/src/launcher/`)

- [ ] Player and GM links work

### Player home (`/src/player/`)

- [ ] Generator + sheet only; handoff hint visible

### Character generator (`/src/editor/`)

- [ ] Post-load: **Edit character** opens full builder at current level (feats onward)
- [ ] Post-load: **Level up** disabled until sheet Total XP meets next-level threshold; tooltip on hover when disabled
- [ ] Creation flow: Race → Background → Theme → Class → Attributes → Powers → Feats → Equipment
- [ ] Theme step: source filter limits the list; a level 4 character shows the starting feature as active and level 5 and 10 as locked; a linked power name and its arrow stay on one line beside the level note (for example Aqua Regia); the starting power appears under Theme on the Powers step
- [ ] Feats step: with the class-name checkbox on (e.g. Warlord), the name list includes later alphabet feats such as Lend Strength / Lend Might, not only A–C names
- [ ] **Equipment step** — add item from compendium to inventory; equip to body slot; unequip (×); swap via occupied slot; gold (gp) field persists
- [ ] Export downloads `.json`

### Character sheet (`/src/sheet/`)

- [ ] Calculated fields populate; level/score changes recalc

### GM console (`/src/gm/`)

- [ ] Campaign stats line (e.g. `2 campaigns created · 1 active`)
- [ ] **Manage campaigns** opens `/src/gm/campaigns/`
- [ ] **Quick-create character** opens editor

### Campaigns (`/src/gm/campaigns/`)

- [ ] **Online campaigns** — expand list; create multiple; active campaign shows invite and character count

### Feedback (`/src/feedback/` and `/src/gm/feedback/`)

- [ ] **Feedback** link present on player hub, launcher, home hub, GM console nav, and the character generator sidebar
- [ ] Submit form: choosing a category + title + details and clicking **Send feedback** shows a thank-you (server running)
- [ ] With the API offline, submit shows a clear "server may be offline" notice
- [ ] GM stats page: without a GM session shows the "GM session required" panel; with one, shows totals + by category/area/status + most recurring, and entries can be filtered, status-changed, and deleted

### Legacy (developers only)

- [ ] `npm run pack:player` — optional; not the primary distribution
- [ ] `npm run start:legacy` — static serve on 5173

### PDF (`npm run pdf`)

- [ ] `output/alter-ego-sheet-page1.pdf` created without error

## Recording test changes

When adding scripts or cases, update the **Automation status** table and list new `tests/*.test.mjs` files here.
