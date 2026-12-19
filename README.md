<h1 align="center"><a href="https://elzixindustries.github.io/quicktrail-guide/"><img src="quicktrail.png" width="100%" alt="Quicktrail · Solo leveling for Alliance and Horde in World of Warcraft Forever"></a></h1>

<p align="center"><strong>Free addon for levels 1–60</strong> &nbsp;·&nbsp; Version 1.15.1 &nbsp;·&nbsp; By Elzix Industries</p>
<p align="center">
  <a href="https://github.com/elzixindustries/quicktrail-guide/releases/download/v1.15.1/Quicktrail-1.15.1.zip"><strong>Download Quicktrail</strong></a> &nbsp;·&nbsp;
  <a href="https://elzixindustries.github.io/quicktrail-guide/">Player guide</a> &nbsp;·&nbsp;
  <a href="https://elzixindustries.github.io/quicktrail-guide/#screenshots">Screenshots</a> &nbsp;·&nbsp;
  <a href="https://elzixindustries.github.io/quicktrail-guide/#updates">Updates</a> &nbsp;·&nbsp;
  <a href="https://github.com/elzixindustries/quicktrail-guide/issues/new">Send feedback</a> &nbsp;·&nbsp;
  <a href="https://elzixindustries.github.io/quicktrail-guide/#support">Support Quicktrail</a>
</p>

Quicktrail shows your next quest, who to talk to, and how far you need to travel. Start with a new character or pick up halfway through a zone. The guide uses your quest log, bags, and completed quests.

**Requires [QuestieDB for WoW Forever](https://www.curseforge.com/wow/addons/questiedb).** It supplies updated quest and location data in the background. The full Questie interface is optional.

## Choose how you level

<p align="center">
  <a href="screenshots/speed-run.png"><img src="screenshots/speed-run.png" width="47%" alt="Speed Run in Loch Modan showing Gathering Idols and the next three steps"></a>
  &nbsp;
  <a href="screenshots/dynamic.png"><img src="screenshots/dynamic.png" width="46%" alt="Dynamic mode tracking two nearby murloc objectives in Westfall"></a>
</p>

**Speed Run** follows numbered chapters for your race and faction. Use **Up next** to plan a stop before you leave town. You can switch modes and resume your saved step later.

**Dynamic** follows the quests you already have. When several objectives share a spot, select one under **Nearby** to change the compass target. On the Westfall coast, for example, you can track Tidehunters and Oracles without leaving the beach.

[Explore all eight screens](https://elzixindustries.github.io/quicktrail-guide/#screenshots) · The Speed Run panel was captured in WoW. The other images show Quicktrail’s offline preview with sample quests and substitute fonts.

## Get started

Download **[Quicktrail-1.15.1.zip](https://github.com/elzixindustries/quicktrail-guide/releases/download/v1.15.1/Quicktrail-1.15.1.zip)** (1.3 MB) for WoW Forever. You’ll also need QuestieDB.

1. Install **QuestieDB** for your Forever game in [CurseForge](https://www.curseforge.com/wow/addons/questiedb) or download the [QuestieDB Forever ZIP](https://github.com/Questie/QuestieDB/releases/download/v1.1.15/QuestieDB-1.1.15-Forever.zip).
2. Close WoW. Extract Quicktrail and any manually downloaded dependency into `World of Warcraft/_forever_/Interface/AddOns/`. Check for `Quicktrail/Quicktrail.toc` and `QuestieDB/QuestieDB_Forever.toc` in separate folders.
3. Enable both addons at character selection. On first login, choose a mode, flight alerts, quest automation and junk sale settings. Select **Start guiding**.
4. Drag the title bar to move the guide. Hold **Shift** to handle a quest dialog or merchant visit yourself.

When upgrading, replace the old Quicktrail folder. Keep the WTF folder for saved progress and settings. Use `/qtrail about` to check both versions.

The [release page](https://github.com/elzixindustries/quicktrail-guide/releases/tag/v1.15.1) includes the player download and the [matching addon source, build tools and tests](https://github.com/elzixindustries/quicktrail-guide/releases/download/v1.15.1/Quicktrail-1.15.1-source.zip). GitHub’s **Code → Download ZIP** and automatic **Source code** archives contain the guide website. For installation help, see the [player guide](https://elzixindustries.github.io/quicktrail-guide/#guide).

<details>
<summary><strong>See character setup and the chapter browser</strong></summary>

<p align="center">
  <a href="screenshots/setup.png"><img src="screenshots/setup.png" width="47%" alt="First login with Dynamic selected and per-character settings"></a>
  &nbsp;
  <a href="screenshots/routes.png"><img src="screenshots/routes.png" width="46%" alt="Routes tab showing chapter 4, Lakeshire, with a saved step"></a>
</p>

Reopen setup with `/qtrail setup`. To see the chapters for your character, open `/qtrail` and select **Routes**.

</details>

## Catch nearby flight paths

<p align="center">
  <a href="screenshots/flight-alert.png"><img src="screenshots/flight-alert.png" width="468" alt="Southshore flight path nearby, 45 yards away. Choose Guide me or Later."></a>
</p>

Even when your next quest is in another zone, Quicktrail can alert you within **300 yards** of a friendly or neutral flight master (and **500 yards** for key continent hubs), and give next-leg directions for flights, Hearthstone, class teleports and crossings. **Guide me** takes a detour and keeps your place. **Later** leaves the compass on your current quest.

<p align="center">
  <a href="screenshots/flight-guide.png"><img src="screenshots/flight-guide.png" width="388" alt="The Southshore detour points to Darla Harris and offers Back to guide"></a>
</p>

Talk to the flight master to learn the path. Quicktrail returns to your quest when the stop is confirmed. If you already know a suggested path, [see how Forever reports learned stops](https://elzixindustries.github.io/quicktrail-guide/#flights).

## Know when a quest is done

<p align="center">
  <a href="screenshots/turn-in.png"><img src="screenshots/turn-in.png" width="47%" alt="Goretusk Liver Pie is ready to turn in to Salma Saldean"></a>
  <a href="screenshots/reward.png"><img src="screenshots/reward.png" width="47%" alt="A second banner confirms the hand-in and shows XP and money"></a>
</p>

The first banner tells you where to turn in a finished quest. The second shows what you earned. Open **Alerts** to preview each banner and choose which sounds to play.

## Useful commands

| Type in WoW chat | What it does |
| --- | --- |
| `/qtrail` | Open settings. |
| `/qtrail setup` | Review this character’s choices. |
| `/qtrail dynamic` | Plan around your current quests. |
| `/qtrail speed` | Join or resume a Speed Run. |
| `/qtrail bag` | Start or resume the optional Cozy Sleeping Bag trip from level 14, or return to your guide. |
| `/qtrail reset` | Bring the guide back on screen. |
| `/qtrail about` | Check your version and copy the guide and feedback links. |

[Search the command reference](https://elzixindustries.github.io/quicktrail-guide/#commands)

## Help improve Quicktrail

[Check known issues](https://github.com/elzixindustries/quicktrail-guide/issues) or [report a problem](https://github.com/elzixindustries/quicktrail-guide/issues/new). For a route problem, include the Quicktrail and QuestieDB versions, mode, faction, level, zone, quest, and what happened. **Reports are public.** Leave out account details and saved files. Crop chat and names out of screenshots.

Quicktrail is free for everyone. If it saved you a trip across Azeroth, you can [support future updates through PayPal](https://elzixindustries.github.io/quicktrail-guide/#support).
