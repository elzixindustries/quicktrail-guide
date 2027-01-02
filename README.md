<h1 align="center"><a href="https://elzixindustries.github.io/quicktrail-guide/"><img src="quicktrail.png" width="100%" alt="Quicktrail · Solo leveling for Alliance and Horde in World of Warcraft Forever"></a></h1>

<p align="center"><strong>Free 1–60 speed leveling &amp; dynamic questing addon</strong> &nbsp;·&nbsp; Version 2.01.01 &nbsp;·&nbsp; By Elzix Industries</p>
<p align="center">
  <a href="https://github.com/elzixindustries/quicktrail-guide/releases/download/v2.01.01/Quicktrail-2.01.01.zip"><strong>Download Quicktrail</strong></a> &nbsp;·&nbsp;
  <a href="https://elzixindustries.github.io/quicktrail-guide/">Player guide</a> &nbsp;·&nbsp;
  <a href="https://elzixindustries.github.io/quicktrail-guide/#screenshots">Screenshots</a> &nbsp;·&nbsp;
  <a href="https://elzixindustries.github.io/quicktrail-guide/#updates">Updates</a> &nbsp;·&nbsp;
  <a href="https://discord.gg/HKuJZwWsgz">Join our Discord</a> &nbsp;·&nbsp;
  <a href="https://github.com/elzixindustries/quicktrail-guide/issues/new">Send feedback</a> &nbsp;·&nbsp;
  <a href="https://elzixindustries.github.io/quicktrail-guide/#support">Support Quicktrail</a>
</p>

Quicktrail is a free solo leveling guide for levels 1–60 in World of Warcraft Forever. Start a fresh character or jump in halfway through a zone.

**Requires [QuestieDB for WoW Forever](https://www.curseforge.com/wow/addons/questiedb).** QuestieDB runs in the background for quest and location data. The full Questie interface is optional.

## Built for fast 1–60 leveling

**Speed Run** gives you a heavily optimized 1–60 solo route for every Alliance and Horde race, including Skyborne. Chapters are ordered to grab compatible hub quests before heading out, clear overlapping camps in one pass, skip dead-end courier trips, and stick to solo-safe mob levels.

<p align="center">
  <a href="screenshots/speed-run.png"><img src="screenshots/speed-run.png" width="46%" alt="Speed Run in Loch Modan showing grouped hub pickups and upcoming steps"></a>
  &nbsp;
  <a href="screenshots/routes.png"><img src="screenshots/routes.png" width="47%" alt="Routes tab showing chapter selection and saved Speed Run progress"></a>
</p>

- Groups overlapping hub quests and ready town turn-ins together, orders multi-hub zones from your actual entry point, favors dense multi-quest hubs (and expiring full-XP hubs) over lone errands, and merges shared mob kills so you clear each camp once.
- Bridges level gates automatically with live **side-area progress counters & progress bars** (`Ch. X • Zone 2/6`, `To Ch. X • Zone`, `Optional • Zone`), saving your chapter step while routing you to the best nearby quest hub until you ding.
- Lets you tune **Combat Difficulty per character** (`Safe -1`, `Even 0`, `Standard +1`, `Aggressive +2` with class recommendations), protects you from hostile-guarded outdoor camps/objects, prioritizes **active timed quests** automatically with a gold `TIMED` badge, and guides multi-step reagent/supply quests in order.
- Pulls on-the-way objectives and closer town turn-ins forward automatically, or offers **Do now** when there is a small detour.
- Lets you join at any level and remembers your chapter, step, and skips across reloads and mode switches.

## Built-in Talent Tree Guide (all 9 classes)

Open your WoW Forever talent window (**N**) to see Quicktrail’s companion **Talent Guide** drawer alongside your trees, covering all **9 classes** and **27 complete 51-point Forever 1.60.1 builds** (3 per class).

- **Build overviews & solo questing pick:** Compare all three specs for your class with point splits, summaries, key strengths, level milestones, and solo tips. Each class pre-selects its **★ Recommended for Solo Questing** build (*Protection* Warrior, *Retribution* Paladin, *Beast Mastery* Hunter, *Combat* Rogue, *Shadow* Priest, *Enhancement* Shaman, *Frost* Mage, *Affliction* Warlock, *Feral Combat* Druid), with one-click switching saved per character.
- **Live next-point highlight & Tree Markers:** Highlights the exact next talent button right on Blizzard’s live tree (`NEXT` in gold when points are available, `NEXT LVL` preview when at zero), updates immediately as you click points, recovers cleanly if you spent points off-plan, and offers toggleable target-rank **Tree Markers** across the tree.
- **Final Level 60 Build viewer:** Click **View Final Build (51 pts)** (or run `/qtrail talents preview`) to inspect the full 3-tree Level 60 layout with prerequisite connectors, spell tooltips showing planned levels and reasons, learned vs. remaining progress, and build-comparison tabs.

## Smart Hearthstone routing

<p align="center">
  <a href="screenshots/hearth-bind.png"><img src="screenshots/hearth-bind.png" width="480" alt="Hearthstone bind prompt for Booty Bay explaining the planned return loop"></a>
</p>

In Speed Run, Quicktrail looks ahead through your upcoming chapter and regional steps and only asks you to bind when the route actually plans a Hearth-worthy return to that inn. The banner tells you why you're binding (such as a multi-turn-in loop or your next chapter hub), covering all 11 neutral hubs including Booty Bay, Ratchet, Gadgetzan, Everlook, and Valanaar. When your Hearthstone will be ready at the end of a hub sweep, field camps are ordered near-to-far so you finish at the far edge and hearth straight home.

## Green Hills of Stranglethorn without the grind

<p align="center">
  <a href="screenshots/green-hills-alert.png"><img src="screenshots/green-hills-alert.png" width="480" alt="Green Hills of Stranglethorn completion alert prompting bank withdrawal and Barnil turn-in"></a>
</p>

*The Green Hills of Stranglethorn* and Chapters I–IV stay out of normal mob-grind routing completely. When you first enter Stranglethorn Vale at level 30+, a one-time heads-up reminds you to stash pages in your bank. Quicktrail tracks all 15 pages and 4 assembled chapters across your bags and bank live, keeps needed pages protected with a cyan bag border, and stops highlighting duplicates you already have banked.

As soon as any chapter (or all four) is ready, a popup offers **Guide me**. If any pages are in your bank, it guides you to the nearest bank first and then hands off straight to Barnil Stonepot once you withdraw them, without touching your Speed Run step. Type `/qtrail pages` anytime to see which page numbers you're still missing.

## Three display layouts

Switch between **Classic**, **Sleek**, and **Split** under **Guide** in `/qtrail` or with `/qtrail style classic|sleek|split`. Text scales from 12 to 26, and card and compass transparency can be set independently from 0% to 90%.

<p align="center">
  <a href="screenshots/layout-sleek.png"><img src="screenshots/layout-sleek.png" width="41%" alt="Sleek translucent layout with live objective progress bars"></a>
  &nbsp;
  <a href="screenshots/layout-split.png"><img src="screenshots/layout-split.png" width="54%" alt="Split layout with movable floating compass, active step card, and Up Next widget"></a>
</p>

- **Classic** (shown above): The full Nightwatch panel with integrated compass, chapter bar, and step list.
- **Sleek**: Compact translucent card with live progress bars directly on the active step.
- **Split**: Three independently movable widgets (floating Wayfinder compass with coords and patrol/city cues, compact Active Step card, and separate Up Next list).

## Dynamic mode

<p align="center">
  <a href="screenshots/dynamic.png"><img src="screenshots/dynamic.png" width="46%" alt="Dynamic mode tracking overlapping murloc objectives in Westfall"></a>
</p>

Switch to **Dynamic** (`/qtrail dynamic`) anytime you want to quest on your own without losing your saved Speed Run chapter. Dynamic plans from your current spot, quest log, bags, and completed quests, groups overlapping objectives, lets you click any row under **Nearby** to aim the compass at that target, tracks WoW Forever's library books (including banked copies), and lets you customize your enemy level cap.

## Cozy Sleeping Bag quest chain

From level 14, Quicktrail includes a dedicated six-stage guide for the Cozy Sleeping Bag chain for both Alliance and Horde, kept separate from your main leveling route until you want to run it.

- Click **Start** on the standing **Cozy Sleeping Bag** row in the panel (or type `/qtrail bag`) to follow the full chain with its own travel directions, crossings, and saved stage progress, and click **Back to guide** anytime to return to your exact Speed Run or Dynamic step.
- Includes spot hints and approach trails for the tricky objects and climbs (Alexston Farmstead cart, Camp Taurajo ruins, Sun Rock Retreat trail, Stonewrought Dam carved faces, and the Thoradin's Wall cart climb).
- If you pass within 500 yards of your next stage on the same map, Quicktrail offers a quick local detour and automatically puts you back on your leveling route afterward. Clears automatically once the chain is finished or the bag is in your bags or bank.

## Optional quests, patrols, cities, and flight paths

<p align="center">
  <a href="screenshots/optional-quest.png"><img src="screenshots/optional-quest.png" width="48%" alt="Optional Quest Spotted popup for Jungle Secrets with Guide me and Skip buttons"></a>
  &nbsp;
  <a href="screenshots/flight-alert.png"><img src="screenshots/flight-alert.png" width="48%" alt="Southshore flight path nearby alert with Guide me and Later buttons"></a>
</p>

- **Optional quests with live NPC spotting:** Timed events and wide patrols like *Jungle Secrets* (Private Thorsen), *Pyrewood Ambush*, and *The Testament of Rexxar* stay out of your base route. When you get close or spot the NPC via nameplates, target, mouseover, or nearby speech, a popup offers **Guide me** or **Not here / Skip**.
- **Class supply vendor markers:** Highlights friendly and neutral supply vendors tailored to your class on the World Map and Minimap (ammo for Hunters/Warriors, poisons & tools for Rogues, reagents for casters/healers, and Demon Grimoires for Warlocks) with stock tooltips, repair indicators, and `/qtrail vendors`.
- **Zone exits & 42-zone road hover paths:** Marks roads, mountain passes, tunnels, bridges, lifts, and ports across 51 zones with smart-anchored destination tooltips and curated road paths on hover.
- **Patrolling NPC callouts & route tracks:** Patrolling quest givers, turn-ins, and unique targets show a **PATROLS** badge, their coordinate range on the card and Split compass, translucent patrol tracks on the World Map, and 6 proximity-sorted minimap breadcrumbs.
- **Capital-city routing:** Street, bridge, tunnel, canal, and elevator directions across Stormwind, Ironforge, Darnassus, Orgrimmar, Undercity, and Thunder Bluff, with subtle turn cues and fading minimap breadcrumb dots.
- **Flight paths & transport:** Shows all accessible faction and neutral flight masters on zone and continent maps (highlighting needed paths in glowing gold and learned paths in mint), alerts within 300 yards of an undiscovered flight master (500 yards for major hubs), remembers learned stops per character, highlights your recommended stop on the flight map, and compares walking, riding, flights, Hearthstone, boats, zeppelins, the Deeprun Tram, and class teleports.

## Alerts, dialogs, and bag tools

<p align="center">
  <a href="screenshots/turn-in.png"><img src="screenshots/turn-in.png" width="47%" alt="Goretusk Liver Pie ready to turn in to Salma Saldean"></a>
  <a href="screenshots/reward.png"><img src="screenshots/reward.png" width="47%" alt="Quest reward confirmation banner showing XP and coins earned"></a>
</p>

Live progress bars update during combat so you know right away when a quest is done. Quest dialogs can auto-accept and turn in planned quests (plus ready off-step turn-ins), highlight gear upgrades and top sell-value rewards, and pause whenever you hold **Shift**. Bag borders protect active quest items, pages, and books in cyan, flag leftover items from completed, dropped, or grey quests in red so you know what is safe to destroy, and highlight gear upgrades in green—alongside optional grey junk selling, auto-repair, and passive AH price hints.

## Get started

Download **[Quicktrail-2.01.01.zip](https://github.com/elzixindustries/quicktrail-guide/releases/download/v2.01.01/Quicktrail-2.01.01.zip)** (1.4 MB) for WoW Forever. You’ll also need QuestieDB.

1. Install **QuestieDB** for WoW Forever in [CurseForge](https://www.curseforge.com/wow/addons/questiedb) or download the [QuestieDB Forever ZIP](https://github.com/Questie/QuestieDB/releases/download/v1.1.15/QuestieDB-1.1.15-Forever.zip).
2. Close WoW and extract Quicktrail into `World of Warcraft/_forever_/Interface/AddOns/`. Check for `Quicktrail/Quicktrail.toc` and `QuestieDB/QuestieDB_Forever.toc` in separate folders.
3. Enable both addons at character selection. On first login, pick your mode, layout, and switches, then click **Start guiding**.
4. When upgrading, replace the old Quicktrail folder and keep `_forever_/WTF/`. Quicktrail automatically refreshes stale cached regional routes on login while keeping your chapter, step, skips, flights, and settings.

The [release page](https://github.com/elzixindustries/quicktrail-guide/releases/tag/v2.01.01) includes the player download and the [matching addon source, build tools and tests](https://github.com/elzixindustries/quicktrail-guide/releases/download/v2.01.01/Quicktrail-2.01.01-source.zip).

## Useful commands

| Type in WoW chat | What it does |
| --- | --- |
| `/qtrail` | Open settings (`/qtrail setup` for first-time choices). |
| `/qtrail speed` | Join or resume a Speed Run. |
| `/qtrail dynamic` | Plan around your current quests without losing your Speed Run step. |
| `/qtrail style classic\|sleek\|split` | Switch between Classic, Sleek, and Split display layouts. |
| `/qtrail opacity 0-90` | Adjust Sleek or Split backdrop opacity (`compass 0-90` for Split compass). |
| `/qtrail talents` | Print your active talent build & next point and open the Level 60 Final Build preview. |
| `/qtrail pages` | Check Green Hills of Stranglethorn progress and missing page numbers. |
| `/qtrail bag` | Start or resume the Cozy Sleeping Bag trip from level 14. |
| `/qtrail reset` | Bring the guide and Split widgets back on screen. |
| `/qtrail difficulty` | Set per-character Combat Difficulty (`safe`, `even`, `standard`, or `aggressive`). |
| `/qtrail vendors` | List nearby class supply vendors (ammo, poisons/tools, reagents, grimoires). |
| `/qtrail mount` | Check Lv 40/60 riding trainer & mount costs with live reputation discounts or start guiding. |
| `/qtrail discord` | Open the Discord community & feedback invite popup. |
| `/qtrail about` | Check your Quicktrail and QuestieDB versions. |

[Join our Discord](https://discord.gg/HKuJZwWsgz) · [Search the full command reference](https://elzixindustries.github.io/quicktrail-guide/#commands) · [Report a problem](https://github.com/elzixindustries/quicktrail-guide/issues/new)

Quicktrail is free for everyone. If it saved you a trip across Azeroth, you can [support future updates on PayPal](https://elzixindustries.github.io/quicktrail-guide/#support).
