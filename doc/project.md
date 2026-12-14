# Project description — Alter Ego

**Last updated:** 2026-10-22

## What this is

**Alter Ego** is the umbrella project for a private D&D 4e campaign (3–7 players). This repository holds the specification ([PROJECT.md](../PROJECT.md)) and **character tools** — generator, sheet (page 1, A4), and GM party view. Numbers follow standard 4e formulas.

Application source is licensed under [GPL-3.0-or-later](../LICENSE). The full compendium database is **not** in Git; see [data.md](data.md) and [legal.md](legal.md).

## Who it is for

| Audience | Value |
|----------|--------|
| **Players** | Open invite link → generator → **Save** (no JSON via chat/USB) |
| **DM** | Create campaign → share link → game editor party picker (polling) |
| **Developer / host** | Default deploy target: `server.masche.at` (Coolify + Docker), live at `https://alter-ego.apps.masche.at`. Browser and compendium checks use that live app: commit, merge to `main`, push, then the user deploys Alter Ego by hand from the Server Management project. Agents in this repo do not switch to that workspace. Details: [deploy-vps.md](deploy-vps.md). Shared-hosting alternative: [deploy-online.md](deploy-online.md). |

**Primary:** Online campaign (browser + small Node/SQLite API).  
**Optional:** Desktop app (Tauri), JSON export/import as backup.

## Requirements and planning (documentation)

| Document | Contents |
|----------|----------|
| [requirements.md](requirements.md) | Requirements with IDs (functional / non-functional) |
| [roadmap.md](roadmap.md) | Phases, completed online-campaign plan, backlog |
| [todos.md](todos.md) | Checklists for host, developer, agents |
| [architecture.md](architecture.md) | Technical overview (deliberately lean, no React) |

## Surfaces (online — recommended)

```text
┌─────────────────────────────────────────────────────────────┐
│  Host: dist/app/ + API /api                                  │
└─────────────────────────────────────────────────────────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌─────────┐  ┌──────────────────────────────────┐
│ Join    │  │ GM console                        │
│ ?c=&t=  │  │ Create campaign · quick-build · game editor │
└────┬────┘  └──────────────────────────────────┘
     ▼
┌─────────────────────────────────────────────────────────────┐
│  Player hub → generator → Save → API → SQLite               │
└─────────────────────────────────────────────────────────────┘
```

**Desktop (optional):** Launcher ([launcher](../src/launcher/)) → player or DM; sync only when the API is reachable.

## Technical approach

| Layer | Stack |
|-------|--------|
| UI | HTML, CSS, ES modules (`src/`) |
| Build | **Vite** → `dist/app/` |
| API | **Express** + **SQLite** (`server/`) |
| Desktop | **Tauri 2** (optional) |
| Data | `localStorage` + campaign API; compendium stub until `alter_ego.db` |

Details: [architecture.md](architecture.md).

## What already works

- **Campaigns** (`/src/gm/campaigns/`): create campaigns; **Use this campaign** sets the active GM session for Encounters and Workshop
- **Workshop** (`/src/gm/workshop/`): GMs create shared homebrew compendium entries (`SourceBook = hbrw_{GM}`); visible in Character Generator and Encounters pickers
- Game editor (`/src/game/`): legacy encounter UI; primary surface is Encounters under Campaigns
- Character generator, sheet, formulas, JSON export
- **Race step:** a racial ability choice with two options shows the fixed bonus, then those two bonuses in columns with the word or between them; after a pick it names the bonus chosen at 1st level and summarizes the fixed bonus and the chosen bonus (the step still cannot continue until one option is chosen; a race that grants +2 to any one ability keeps the dropdown); the Genasi elemental manifestation dropdown shows a read-only list under the choice (the power's flavor, the full benefit, and the power name with an arrow that opens the compendium in a new window); after a manifestation is chosen, the Racial Traits fold replaces the choose-one sentence with a short line (the manifestation name, shortened bonuses, and the power name as that same kind of link); opening the character rewrites Resistances, senses, and saves from that chosen manifestation, so a Watersoul does not keep every soul's resistance; core/subrace pickers (the subrace picker lists a "None (play the base race)" option first, so a race that has subraces can be played without one — subraces are optional), ability “or” choices on race step, racial power/feat grant tiles, compendium hover links in preview and notes; descriptive racial traits (languages, skill bonus, resistances, senses, speed, other texts) grouped in one collapsed-by-default "Racial Traits" fold; structured traits applied to the sheet/mirror at their fields (Languages, Resistances, Special Senses, Speed, and Saves) with manual edits preserved; a chosen Genasi manifestation adds its own sheet values there (Water breathing on Special Senses for Watersoul and Causticsoul, the resistance with its 11th- and 21st-level amounts on Resistances, and a saving-throw bonus on Saves); a +1 to Fortitude, Reflex, or Will stays in the short trait line; racial powers that offer a choice of attack ability and/or damage type (e.g. Dragon Breath) show dropdowns inside that power's grant fold and store the picks per character (`selections.racePowerAbilityChoices` / `selections.racePowerDamageChoices`); when a power offers these choices they are required to finish the race step and annotate the power name in the notes (e.g. `Dragon Breath (Dexterity, fire)`); when a subrace replaces a base-race trait or granted power/feat (e.g. a Draconian subrace's flight replacing a Dragonborn trait), the base item is suppressed from the combined preview, notes, grant tiles, and sheet so only the subrace's version shows (detected by auto-parsing the subrace body plus a curated override map); monster races that carry no flavor in their race entry (e.g. Bugbear) get supplemental **lore-only** folds pulled from the matching Monster compendium entry (statistics stripped), shown collapsed in the preview and resolved by exact race-name → monster-name match plus a curated override map (`metadata/race-monster-fluff.json`). A human chooses Heroic Effort or a bonus at-will. Heroic Effort is stored as the racial power. The bonus at-will adds one class at-will slot. A bold racial defense bonus, such as +1 Fortitude, Reflex, and Will, is written to those defense Misc boxes. Bonus Skill adds one trained class skill
- **Class step:** granted class features are listed under Class features. Each name opens the same hover card as other compendium links, showing that feature's text. The chosen Commanding Presence (Inspiring Presence, Tactical Presence, and the other marshal options) is listed with the features that every warlord has. When a build section does not name a class feature, the presence that matches the build name is used. Flat bonuses from those features apply to the character: Combat Leader is +2 initiative, and a selected Improved Initiative feat is +4, so the two together are +6 before Dexterity and half level. A handwritten Misc value that is exactly the feat's +4 is treated as that feat and is not added again. The character sheet Misc box shows the handwritten extra plus those feature bonuses together. Features that say "when you choose" or "this class feature replaces" apply only when the selected build names them, and a replacement drops the feature it replaces (Canny Leader replaces Combat Leader). Sentences with if/when/whenever/unless are skipped, including action-point presence options. Unconditional skill bonuses (Canny Leader's +2 Insight and Perception) are class skill bonuses. The curated override in `data/class-effect-overrides.json` is used only when a class entry has no feature section. A **Hybrid class** checkbox (off by default) hides hybrid classes from the normal list; when on, only hybrid classes are listed and a second class picker appears so two hybrid classes can be chosen. Both pickers share the one source filter and are stacked full-width so revealing the second never resizes the first. Hybrid is detected by class name prefix ("Hybrid …"). UI/storage only for now (`selections.classHybrid`, `selections.hybridClassIds`); merging two classes into HP/skills/powers/sheet is deferred. A trained-skill line such as "Dungeoneering or Nature" counts as one required skill, and then the "choose N more" count.
- **Theme step:** optional, after Background. Search and the same All + source-book filter as Race and Class. **Prerequisites** defaults to Eligible: a theme with no requirement stays listed; a written race, fey-origin, class, power-source, role, or alignment requirement is hidden when that fact is already known and does not match. Class, trained-skill, and spellbook gates wait until the class (and its build, when it has one) exists. Gender words are shown and not checked. Ability scores and level are not theme gates. **Setting** groups source books (Generic, Dragon, Neverwinter, Dark Sun, Elemental Chaos, Feywild, Underdark, Drow, Vile Darkness) and defaults to All. Each row shows the prerequisite, the skills the theme grants, and whether level 1 grants an attack, a utility, or a feature. A saved theme that later fails its prerequisite stays selected and blocks Next with a warning. The preview splits the theme into Details, Features (starting, level 5, level 10), Powers, and a collapsed description. A level 4 character receives the starting feature only. Level 5 and level 10 sections stay locked until the character reaches them. Flat skill and initiative bonuses in unlocked features apply when the sentence is not conditional (if, when, whenever, or unless). A sentence with while is also left as prose for theme feats, formulas, saves, and ability scores. Skill, ability, and saving-throw phrases are highlighted in the feature text. A feat or power name is a link with an arrow that opens that compendium entry in a new window. The arrow and the name stay on one line, and a power's level note stays on that same line. "You gain the X feat" adds a read-only Theme feat slot labeled with the theme name. Alchemist is the Alchemist feat plus one formula slot per unlocked feature (the 1st-level formula stays capped at level 1). Those formula slots are listed under Rituals, labeled with the theme name, and can be changed there; they disappear when the theme changes. Sorcere Adept grants Ritual Caster, or two ritual choices in that same Rituals section when the character already has Ritual Caster. Saving-throw bonuses are written onto Saves, and an ability bonus is added to the mirror score. The starting power is added as a read-only theme power labeled with the theme name when a compendium power with that name exists. Optional utility and attack powers stay in the description.
- **Attributes step:** on a new level-1 character, a gold **Ability Scores** heading and a 22-point point-buy grid, plus a **Recommended ability scores for this class** button (same pattern as powers/feats/equipment) that fills the draft toward the class's Key Abilities. **Apply ability scores** stays disabled until the point-buy is valid, then writes the bases into the ability scores and hides the grid and the summary above it. Higher-level characters do not show that block. Shares the `autoPointBuy` allocator with quick-build. Also handles **4e ability score increases (ASI)**: at levels 4/8/14/18/24/28 the player raises two different abilities by +1 (per-level dropdowns) and confirms them together; the picker then hides. At levels 11/21 all six abilities gain +1 automatically. Increases stack with each other and racial/base bonuses and may exceed 18; the level-up flow routes here whenever an ASI choice is pending. The skills table on this step fills Total, ability, and armor (including the global armor penalty) from the character. That penalty applies to Acrobatics, Athletics, Endurance, Stealth, and Thievery. Those cells are read-only and do not show stepper arrows. The player types only in Misc, and uses the Trained checkboxes for class skills.
- **Powers step:** class power slots are grouped under At-Will, Encounter, Daily, and Utility. Each heading shows how many of that type's slots are filled, for example At-Will (2 of 2). Slot rows name only the level and type (Level 1 at-will), and the count updates as powers are chosen or cleared. **Recommended powers for this class** fills empty level-1 slots from the build's suggested at-wills, encounter, and daily. Below the slots, read-only **Race**, **Class**, **Background**, **Theme**, and **Items** sections list powers granted by those choices. Class here means class-feature powers only (for Warlord, Inspiring Word; Battlefront Shift when that feature is taken), not suggested or chosen slot powers. Each row shows the power name and a compendium link on the same line. At-Will, Encounter, Daily, or Utility is text in that box, not a separate heading. The second line names the source, and an item row names the item. Item powers come from every item in inventory, equipped or not, including magic items that print the power on the item entry itself (for example Hungry Spear's Encounter power) rather than linking a separate power id. A printed power card on the item, such as Hand of Salzacas, keeps that card's name. A heading that is only Power uses the item name. Consumable, weekly, monthly, and healing-surge powers are included. Those inline powers are stored in the normalized `item_power` table and are not copied into the power list, so they stay out of the power search. When that table is missing, the same text is read from the item body. These rows have no remove button. Change them by choosing a different race, class, background, theme, or item.
- **Feats step:** chosen feat slots stay editable. **Race**, **Class**, **Background**, **Theme**, and **Items** sections list feats granted by those choices (for example Ritual Caster for Wizard, or the Alchemist feat from the Alchemist theme). Background and item feats come from a feat link or a "you gain the … feat" line. Item feats come from every item in inventory, equipped or not. Those rows are read-only, show the compendium link on the name line, and are left out of the feat picker. The second line names the source. Change them by choosing a different race, class, background, theme, or item. A checkbox under the source filter is labeled with the class name and, when on, keeps only feats that name that class as a prerequisite and loads the full feat pool so names later in the alphabet are not missing. The Feat picker search appears when more than five feats remain. Under it, feat names are listed beside the selected feat's compendium entry. The highlighted name is for reading until a row is chosen. Choosing a row fills the active slot.
- **Equipment step:** inventory list, body-slot equip UI (armor, weapons, implement, worn items), compendium picker with category tabs and source filter, manual gold (gp) field. On **new level-1 character creation** (not edit), auto-applies curated starting kits (Fighter Great Weapon / Guardian), sets leftover gold, and syncs AC, armor check, speed, and basic attack lines to the sheet mirror; gear remains editable afterward. Level-1 characters also get a **Recommended equipment for this class** button (same pattern as powers/feats) to force-reapply the build kit and refresh sheet stats. Chainmail's armor bonus stays +6 in the Armor column, and its speed penalty of −1 is filed under Speed — Armor even when the class is proficient with chainmail. A light shield's +1 is a shield bonus to AC and to Reflex, both filed in MISC 2. A heavy shield's +2 works the same way. A magic +1 on the armor is Enhancement. The defense row shows 10 + half level once. A defined item uses the bonus printed for the equipped level (Belt of Vigor is +2 at level 12, not the generic +3). Armor and shield numbers come from that parser, not from the stored `armor_stats` rows, until those rows are rebuilt. A level-scaled neck item such as an Amulet of Protection uses only the **selected item level** (level 1 shows +1 Fort, Ref, Will; the amount is the compendium table row at or below that level). If another equipped item grants the same kind of bonus to the same defense, only the higher one is used, and each of those items shows a red exclamation. The kinds are enhancement, item, circumstance, feat, power, racial, proficiency, shield, armor, and a written defense bonus. A bonus with no type still adds. An armor bonus is the armor's own Armor Class bonus. Any equipped **base weapon, armor, or implement can be made magic** via an inline **Magic bonus** selector (None/+1/+2/+3): the chosen bonus drives attack+damage enhancement (weapons), AC enhancement (armor), or implement-power enhancement (implements), a derived display name ("+2 Chainmail"), and a derived item level + price. The melee/ranged attack lines show the higher of the equipped weapon's and implement's bonus, and the **printable power cards** fold the correct enhancement into each power (weapon powers use the weapon's bonus, implement powers the implement's). The bonus→level→price rules live in a GM-editable config (`metadata/magic-equipment-tiers.json`, defaults +1@L3, +2@L11, +3@L22; price = base item cost + per-tier increment).
- **Printable rule cards:** a **Print cards** button in the wizard's character-collection panel opens `src/print/cards.html`, which renders one condensed tile per power, feat, and ritual the character has (universal actions are not printed here — they live on the shared Resources page). Each tile keeps the mechanical rule text and strips flavor via `src/ui/condense-rule-text.js`. An item power that is not its own compendium power uses the text stored from the item, and that text is condensed the same way. Power tiles are personalized (`src/character/power-card-values.js`): an attack like "Strength vs. AC" gains the actual to-hit, and "Strength modifier" damage terms show the modifier value. Calculated numbers are black. The dialog chooses Powers, Feats, and/or Rituals. That page prints on A4. The character sheet's **Include power and feat cards** box prints those power cards, then the feat cards, on A4 after page 1. Power cards use a two-column grid with at most four cards per page. Feat cards use the same header, meta line, border, and condensed description at about half the height, so more fit on a page. A long card grows instead of clipping.
- **Sheet mirror grants:** the Collection tab lists Race Powers, Race Feats, Class Powers, Class Feats, Theme Powers, and Theme Feats as read-only slots. They are stored on the character by category (`selections.grantSlots`, plus `selections.classFeatIds` and the matching notes). A race selection adds or removes the race slots; a class selection adds or removes the class slots; a theme selection adds or removes the theme power slots, the theme feat slots, and any formula or alternate ritual choices. Chosen powers and chosen feats stay in their own fields. The printable sheet lists race, class, theme, chosen, background, and item powers in the power index, grouped by usage. Consumable, weekly, monthly, and healing-surge item powers stay in those groups, so a consumable utility is not filed under Utility. Theme feature text is appended with background text on the class-features field.
- **Printable character sheet:** **Print sheet** opens `src/sheet/index.html` filled with the character. The sheet is read-only: numbers are black and centered, names and notes stay left-aligned, and the page has no text fields, steppers, or resize grips. Defense ability boxes use the higher ability modifier. Heavy armor leaves the AC ability box at 0. It is one A4 page (210 mm × 297 mm): abilities and hit points, defenses and action points, movement, senses, basic attacks, and feats; then a wide skills table; then features, a power index, and equipped items. The on-screen Scale slider does not change the printed page. **Include power and feat cards** is on by default and remembered for the session. The level 1–30 table lives on the Resources page.
- **Player resources page:** a shared, character-independent reference at `src/resources/index.html` (linked from the Player hub and GM console), holding the **Values by Level (1–30)** table, a **formula key**, and the **Universal actions** every character can use (hydrated from `metadata/universal-actions.json` via the compendium). A **Print** button opens a pop-up dialog to choose which sections to print, then prints only those (toggling `.no-print` on the rest).
- **Feedback and tracking** (`/src/feedback/` + `/src/gm/feedback/`): a shared **Feedback** menu item (player hub, launcher, home hub, GM console, character generator sidebar) opens a categorized submission form for both players and GMs — categories are problem/bug, got stuck, wrong (per 4e rules), missing, feature wish, and do differently, plus optional area/severity/contact and auto-captured app version/role. Entries POST to a public `/api/feedback` endpoint (no auth, rate-limited) and are stored in SQLite. A GM-only statistics page (`/src/gm/feedback/`) aggregates entries (totals, last 30 days, by category/area/status, most recurring category+area) and lets the GM filter, change status (open/triaged/resolved/wontfix), and delete; reading/managing requires a GM campaign token.
- Vite build, launcher, player hub
- Desktop (Tauri), CI builds Windows/Mac
- API smoke test: `npm run test:api`
- Security and input tests: `npm test` (51 tests: SQLi, auth, file import, XSS)

## Game editor / encounters

The **Encounters** page (`/src/gm/campaigns/encounters/`) is the GM combat-prep surface: roster in **rest mode**, **initiative mode** (d20 + static, sorted turn order), and post-encounter **rewards** (XP, gold, compendium items to linked PCs). Legacy **game editor** (`/src/game/`) remains for compatibility.

Specification: [game-editor.md](game-editor.md).

## Compendium normalization

The compendium is moving from runtime HTML parsing to a **normalized SQLite** schema built once at import time. `tools/normalize/normalize.mjs` (`npm run normalize`, schema version 2) reads the denormalized `entries` table and writes structured tables for character-builder categories (races/subraces incl. structured racial traits, classes incl. hybrid links, powers, equipment, item powers printed on the item, backgrounds, source books) **and** the remaining compendium categories: monsters (combat stats + abilities/skills/resistances/powers/traits), feats (prerequisites, bonuses, grants), rituals + class ritual grants, glossary + `entry_links`, paragon paths/epic destinies/themes, and reference listings (trap, companion, deity, disease, poison). Parse failures land in `normalize_warnings`. The app reads normalized-first with a parse fallback per category. GM source-book date filtering is shipped. Details: [compendium-schema.md](compendium-schema.md).

## Still open (summary)

- Full compendium (`alter_ego.db`) — phase 1 in [roadmap.md](roadmap.md)
- Finish the hybrid (B-024) merge UI (trained-skill pool + proficiencies in the skill/equipment step, enforce `hybridPowerCoverage`); the GM still fills in the remaining `source_books.release_date` values (UI shipped)
- DM combat surface — phase 3 (uses encounter roster)
- Optional: SSE instead of polling, DELETE character via API

## Quick start (developer)

```bash
npm install
npm test
```

Browser and compendium checks use the live app. See `.cursor/rules/verify-on-live.mdc`.

| URL (live) | Page |
|------------|------|
| https://alter-ego.apps.masche.at/src/launcher/ | Role picker |
| https://alter-ego.apps.masche.at/src/gm/ | DM (campaign) |
| https://alter-ego.apps.masche.at/src/join/ | Invite (with `?c=&t=`) |

## More documentation

| File | Contents |
|------|----------|
| [files.md](files.md) | File reference |
| [bugs.md](bugs.md) | Known limits |
| [tests.md](tests.md) | Test checklist |
| [deploy-online.md](deploy-online.md) | VPS deploy |
| [deploy-vps.md](deploy-vps.md) | Ubuntu 26.04 + Coolify single-container deploy |
| [../README.md](../README.md) | Short guide (EN) |
