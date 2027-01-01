---
title: "Tools and Websites"
description: "The Path of Exile 2 tools worth bookmarking: FilterBlade loot filters, Exiled Exchange 2 price checks, Path of Building 2 builds, PoE2DB data, Craft of Exile planning, Solved Exile, and Gamers Calc."
tags: [gaming]
last_update:
  date: 2027-01-01
---

# Tools and Websites

:::note
Last updated for Path of Exile 2 v1.0 on 2027-01-01.
:::

Path of Exile 2 leaves loot filtering, price checking, build math, and crafting odds to the community. These seven tools cover those gaps, from a loot filter that hides junk drops to a simulator that tests a crafting plan before you spend currency on it.

For the shortcuts these tools replace, see [beginner tricks](Beginner/beginner-tricks.md).

## Quick Reference

| Tool | What it does | Platform |
| :--- | :--- | :--- |
| [FilterBlade](https://filterblade.xyz) | Loot filter generator and editor built on NeverSink's filters | Web, PC and console |
| [Exiled Exchange 2](https://kvan7.github.io/Exiled-Exchange-2/) | In-game trade search overlay | Desktop app |
| [Path of Building 2](https://pathofbuilding.community) | Free offline build planner | Windows desktop |
| [PoE2DB](https://poe2db.tw) | Item, skill, and modifier database | Web |
| [Craft of Exile](https://beta.craftofexile.com) | Crafting calculator and simulator | Web (beta) |
| [Solved Exile](https://app.solvedexile.com/) | Browser build planner and calculator | Web, desktop and mobile |
| [Gamers Calc](https://gamerscalc.com/poe2/) | Quick weapon DPS, hit, defence, and currency calculators | Web |

## FilterBlade

[FilterBlade](https://filterblade.xyz) is an online editor for NeverSink's loot filters, covering Path of Exile 1 and 2. The filter controls what drops appear on the ground, what gets colours, sounds, beams, and minimap icons, and what is hidden entirely.

Strictness is the main choice. There are seven presets, from Soft to Uber Plus Strict, and each one hides more than the last. Semi-Strict or Strict suits the campaign and early maps; Very Strict or tighter is the usual step once your gear is settled in maps and you no longer need ordinary drops. Common guidance is to start around Semi-Strict, move up as your gear and wealth grow, and drop back down if upgrades stop appearing.

FilterBlade works for both PC and console players, but only through your Path of Exile account. Use the **Sync** option on the export screen to upload the filter to your account, then pick it in the in-game filter list. Console players have no file download, so account sync is the path there; PC players can also download the filter file manually. You can also test drops on the Simulate tab before exporting, and the Customize tab edits individual rules, colours, and sounds.

## Exiled Exchange 2

[Exiled Exchange 2](https://kvan7.github.io/Exiled-Exchange-2/) is a desktop overlay for price checking, forked from Awakened PoE Trade. Hover an item and press `Ctrl+D`: the app reads the item text that Path of Exile 2 copies to the clipboard, searches the trade market, and shows what similar items are listed for without leaving the game. Hold `Ctrl` to keep the window from closing, or use `Ctrl+Alt+D` to open a window that stays put.

The overlay does not set the price for you. You tick the stats and filters that matter for the item; related mods are grouped into pseudo stats such as total elemental resistance, and the search range is filled in with a slight margin below the roll so you have listings to compare. By default the overlay key is `Shift+Space`, `Alt+W` opens the item on the wiki, and `F5` goes to your hideout.

:::warning
Only download Exiled Exchange 2 from the [official site](https://kvan7.github.io/Exiled-Exchange-2/) or the [GitHub releases page](https://github.com/Kvan7/Exiled-Exchange-2/releases). `exiled-exchange2.com` is not an official site, and the project's FAQ warns that other mirrors may be unsafe or malicious. The real project lives at `github.com/Kvan7/Exiled-Exchange-2`.
:::

The game must run in Windowed Fullscreen or Windowed mode, not exclusive fullscreen, and the app is not compatible with GeForce Now or other cloud services that do not forward clipboard data. Builds exist for Windows, Linux, and macOS; the app is unsigned, so expect a security warning on first launch. No third-party tool is formally approved by Grinding Gear Games, but this one does not inject into the game client, and it sends one server action per keypress.

## Path of Building 2

[Path of Building 2](https://pathofbuilding.community) is the free, open-source community build planner for Path of Exile 2, distributed as a Windows installer or portable zip from the [GitHub releases](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/releases). It runs offline once installed.

- **Import your character**: pull your passive tree, items, and skills in from an existing character, or share a build with a code.
- **See the math**: full offence and defence calculations, including skill DPS, damage over time, life, mana, energy shield, reservations, buffs, auras, curses, and effective DPS, with a detailed breakdown of how each number was derived.
- **Test items before buying**: copy an item from the game and paste it in to see how much of an upgrade it is before spending currency. The planner also includes uniques, rare item templates, and a crafting system.
- **Test passive points before spending them**: allocate nodes on the tree and see exactly how each one changes your stats, with alternate path tracing to plan a whole route at once.

Support is not universal: the project says it supports all skills and support gems and most passives and item modifiers. Supported modifiers show in blue and unsupported ones in red, so a number marked red is a warning that the calculation is incomplete.

## PoE2DB

[PoE2DB](https://poe2db.tw) is a fan-run database for Path of Exile 2 and the companion to PoEDB. It catalogues items and uniques, skill, support, spirit, and lineage gems, modifiers and keywords, desecrated modifiers, crafting and the Forgemaster's Bench, ascendancies, the passive tree, quests and acts, endgame content, and currency.

The useful part for crafting is the modifier reference: each base type and item class links to the modifiers it can roll, with tiers and values, which is what you want open while planning a craft or checking whether a mod can appear on a given item. The site is available in multiple languages and is not affiliated with Grinding Gear Games.

## Craft of Exile (Beta)

[Craft of Exile](https://beta.craftofexile.com) is a browser crafting calculator and simulator with a PoE 1 and PoE 2 switch. For Path of Exile 2 it tracks the current patch and is labelled beta, so treat the numbers as estimates rather than guarantees.

- **Emulator**: emulate crafting directly in the game's crafting interfaces, applying each method to an item as you click.
- **Calculator**: set up modifier requirements and query the odds and cost of hitting them.
- **Simulator**: build a multi-step crafting plan with conditions and routing, then run it thousands of times to see success chance and expected cost per step.
- **Inventory**: save items, import from a paste, and compare crafting routes.

The author is explicit about the limits: it is a work in progress, some features are experimental, and for high-probability crafts (at or below 1 in 100) you should double-check the calculator against the simulator with at least a million runs before spending in-game currency.

## Solved Exile

[Solved Exile](https://app.solvedexile.com/) is a browser build planner and calculator for Path of Exile 1 and 2, with a dedicated [PoE 2 planner](https://app.solvedexile.com/poe2). It runs the calculation engine in the browser on desktop and mobile, and the project says a typical build calculates in about a millisecond.

It covers the same ground as a desktop planner: import from a Path of Building code, a pobb.in, pastebin, or Maxroll link, an XML file, or a live Path of Exile character; edit the passive tree with weapon-set passives and ascendancy points, gear with runes, soul cores, charms, and jewel sockets, and skills with supports and spirit reservations; read damage and defence breakdowns; compare two builds side by side; and share builds with codes or links. PoE 2 also supports importing official `.build` guide files at a chosen character level, though the format carries gear hints rather than full item rolls, so those calculations are incomplete.

The manual is upfront about Path of Exile 2's state in the planner: it follows the early access game, data lags the live patch, some mechanics are still missing, and the numbers are less trustworthy than the Path of Exile 1 planner's.

## Gamers Calc

[Gamers Calc](https://gamerscalc.com/poe2/) is a set of small browser calculators for Path of Exile 2, each answering one question: paste an item for its physical, elemental, and total DPS (plus a 20%-quality estimate), compare two items side by side, work out hit and crit damage after resistance and armour, or check effective HP, armour, and evasion and block numbers. A currency calculator pulls live league rates from poe.ninja and converts between Divine, Exalted, and Chaos, including a pasted stash tab.

It is a lookup tool rather than a build planner: item text stays in the browser, and every calculator has a "how it's calculated" page listing the formula, a worked example, and sources. Constants are re-checked against patch notes, Path of Building, and PoE2DB, with the date shown on each tool.

## Which Tool to Open First

- **Leveling**: FilterBlade on Semi-Strict or Strict, plus Path of Building 2 to test tree routes.
- **In maps**: FilterBlade on Very Strict or tighter and Exiled Exchange 2 for price checks.
- **Planning a craft**: PoE2DB for the modifier list, Craft of Exile for the odds, then the simulator before spending.
- **Planning a build on any device**: Path of Building 2 for offline work, Solved Exile in the browser.

## References

- [FilterBlade](https://filterblade.xyz)
- [Mobalytics: PoE 2 Loot Filter Guide](https://mobalytics.gg/poe-2/guides/loot-filter-guide)
- [Exiled Exchange 2 documentation](https://kvan7.github.io/Exiled-Exchange-2/)
- [Exiled Exchange 2 FAQ](https://kvan7.github.io/Exiled-Exchange-2/faq)
- [Exiled Exchange 2 GitHub repository](https://github.com/Kvan7/Exiled-Exchange-2)
- [Path of Building Community](https://pathofbuilding.community)
- [Path of Building 2 GitHub repository and README](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2)
- [PoE2DB](https://poe2db.tw)
- [Craft of Exile beta](https://beta.craftofexile.com)
- [Craft of Exile About](https://beta.craftofexile.com/about?game=poe2)
- [Solved Exile](https://app.solvedexile.com/)
- [Solved Exile manual: Path of Exile 2](https://solvedexile.com/manual/poe2)
- [Solved Exile manual: importing builds](https://solvedexile.com/manual/importing)
- [Gamers Calc: Path of Exile 2 calculators](https://gamerscalc.com/poe2/)
