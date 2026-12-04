# Strata Links

**Your people, projects and accounts — recognized in every note, without changing a word you write.**

Strata Links keeps the items you work with in clean tables inside Obsidian. Whenever a note names one of them, it shows up as a badge, the note lists it at the top, and it's saved in the note's properties. A graph maps who works on what, with whom, for which client.

Everything runs on your computer. No account, no cloud, no network requests — except to a local AI model, if you choose to turn one on.

> Version 4.7.0 · Obsidian 1.7.2+ · Desktop only · Apache-2.0

---

## Why Strata Links

You already write the names. *"Call with Léa about NewCare for Northwind."* Strata Links turns that sentence into structure:

- **Léa Martin** becomes a person badge with her avatar.
- **NewCare** becomes a project badge with its icon.
- **Northwind Rail** becomes an account badge with its monogram.
- The note now lists all three at the top, and its properties say `people: [Léa Martin]`, `projects: [NewCare — Parcours client]`, `accounts: [Northwind Rail]`.

No `[[links]]` to type, no folder of stub notes per person, no text rewritten. Your notes stay exactly as you wrote them.

---

## Features at a glance

| | |
|---|---|
|  **Item tables** | People, Projects, Accounts — and any type you create, with your own columns. Stored in the plugin, not as notes. |
|  **Badges in your notes** | Names become Figma-style pill badges in Live Preview and Reading view: an avatar for people, a Carbon icon for projects, a 3-letter monogram for accounts. |
|  **Linked items bar** | One compact line at the top of each note: everything it mentions, with "+N more", collapsible per note. |
|  **Item graph** | An infinite canvas of your items and the notes that connect them — search, filters, minimap, inspector. |
|  **Names to decide** | First names, shared names and new names are underlined. Decide them inline or from one side panel. |
|  **Automatic links** | People and projects get their accounts and teammates filled in from the notes they share. |
|  **Duplicates & merge** | "Léa M." and "Léa Martin" are spotted and merged in one click; notes follow. |
|  **Link past notes** | Scan the notes you wrote before installing, link them in one go, undo anytime. |
|  **Local AI (optional)** | A small model running on your computer catches nicknames, initials and names that aren't in your tables yet. |

---

## Install

1. Download `strata-links-4.7.0-install.zip`.
2. Unzip it into `<your vault>/.obsidian/plugins/` — you should get `plugins/strata-links/main.js`.
3. In Obsidian, open **Settings → Community plugins**, refresh, and turn on **Strata Links**.

Updating? Replace the files in `plugins/strata-links/`, then turn the plugin off and on. Your items and settings live in `data.json`, which updates never touch.

---

## Get started in one minute

**Welcome & setup** opens the first time. It has three steps, and closing it never loses your progress.

1. **Add your first items** — pick Person, Project or Account, type a name, press Enter. Repeat. A name is enough; details can come later.
2. **Link your past notes** — *Scan my notes* finds the notes that already mention your items. *Link N notes* saves them all, with Undo.
3. **Local AI** *(optional)* — see what it adds, then set it up or skip.

Click **Finish — see it in a note** and Strata Links opens one of your own notes, already showing its badges.

Until all three steps are done, a **Getting started · 2 of 3** chip on the Items page brings you back.

---

## The Strata Links home

One ribbon icon opens one tab with three sections:

| Tab | What you do there |
|---|---|
| **Items** | Your tables. Add, edit, sort, select, merge. |
| **Graph** | See how everything connects. |
| **Review** | Link past notes one by one, and decide the names that need you. |

### Items

- **Tables per type.** People, Projects and Accounts come built in. **New type** creates your own (Partners, Tools, Locations…), shown as a badge, a tag or a monogram.
- **Edit in place.** Every cell is editable. **Also known as** holds nicknames and short forms, which are recognized in notes too.
- **Columns.** Text, Choice, URL, or a link to another table. Link columns can accept one or several items.
- **Sort** by clicking any column header: A→Z, Z→A, back to default.
- **Select** rows with the checkboxes (shift-click for a range). The dark bar that appears lets you **set a column** on all of them, **merge** two, or **delete**.
- **Look.** The 🎲 gives a person a new random avatar. Click a project or account tile to pick its color — and, for projects, its icon.
- **Details panel.** Every field, everything that points to the item, suggested teammates or accounts from your notes, and the notes it's linked in.
- **Reverse links.** People show the projects they're on; accounts show their people and projects. Read-only, always up to date.

### How items relate

| | Accounts | Projects | People |
|---|---|---|---|
| **A person** | several | several (via each project's Team) | — |
| **A project** | **one** | — | several (Team) |
| **An account** | — | several | several |

A project's account is *implied*: a note about NewCare is also linked to Northwind Rail, shown with a dashed badge ("via NewCare").

---

## In your notes

| You see | It means | Click it to |
|---|---|---|
| A **badge** | Linked to this note | See the item card, open it, or say *Not this* |
| A **dotted blue** underline | Likely — a first name, an AI suggestion | **Link**, *Not this*, or pick someone else |
| An **amber** underline | Needs you — several items share the name, or it's not in your tables | Choose which one, or **Add to People / Projects / …** |

- **Type `@`** to insert any item, or create a new one on the spot.
- **When you leave a note**, its linked items are written to its properties. A small bar offers **Undo**. Values you typed yourself are always kept.
- **Your text is never modified.** Badges are a display layer; only the note's properties change.

### The Linked items bar

Under each note's properties, one line:

`▾ LINKED 6  (Léa Martin) (Hugo Bernard) (NewCare) +3 more   2 names to decide`

- **+N more / Show less** expands it.
- The **chevron** collapses it for that note — remembered.
- **N names to decide** opens the side panel.

### Names to decide — side panel

Every underlined name of the current note in one list, each with the sentence it appears in (click to jump there) and its actions: **Link**, choose between items, **Add to …**, or **Not this** — with Undo. **Link all N likely** handles the easy ones at once. It follows the note you open.

Open it from the status bar, the Linked bar, or the command *Show names to decide (side panel)*.

### How bold?

*Settings → Item linking → How bold?*

| | Linked on its own | Asks you |
|---|---|---|
| **Careful** | nothing | every name |
| **Balanced** *(default)* | full names, aliases, project short names | first names, AI suggestions |
| **Bold** | also first names connected to the note, confident AI suggestions | names shared by several items |

---

## The Item graph

An infinite canvas, drawn with D3.

- **Nodes.** People with their avatar, projects with their icon, accounts with their monogram, notes as small pages.
- **Links.** A note to each item it mentions. Dashed lines are links stored in your tables (a project's account or team).
- **Two views.** *Notes & items*, or *Items only* — where items that share notes are connected, thicker when they share more.
- **Find** (top right, or press `F`), **filter** by table, **minimap** (bottom right).
- **Select** a node to light up its connections; the inspector lists them grouped by table. **Double-click** to open. **Drag** a node to pin it — the layout is saved.
- **Move around.** Drag the background or scroll to pan, `Ctrl`/`⌘` + scroll or pinch to zoom, `0` to fit.

---

## Automatic links from your notes

When a person or project keeps appearing in the same notes as an account or a teammate, Strata Links fills that empty column for you.

- A person gets every account they share **2 or more** notes with.
- A project's Team gets every person it shares **2 or more** notes with.
- A project's single account is filled only with 2+ shared notes **and a clear winner** — a tie is left for you.
- A value you set is never replaced. A value you remove never comes back.
- Filled values are marked (✦, or a dashed badge) so you can review them, and a message lists what changed.

It runs at startup, after linking past notes, and a few seconds after you leave a note. Turn it off in *Settings → Fill link columns from my notes*, or run it on demand from the command palette.

---

## Duplicates & merge

An amber **"N possible duplicates"** chip appears on the Items page when two items look like the same thing:

- same name · one is an alias of the other
- abbreviated name — *Léa M.* / *Léa Martin*
- first name only — *Léa* / *Léa Martin*
- a typo or two — *Northwnd Rail* / *Northwind Rail*

Choose which one to **keep**, or mark them **Not duplicates**. When you merge:

- the other name and its aliases become aliases — so it still links in your notes;
- empty columns are filled from the merged item, and links from other items move over;
- every note listing the old name now lists the kept one, without duplicates.

You can also merge from an item's details panel (**Merge into…**) or by selecting two rows.

---

## Local AI (optional)

Without AI, Strata Links links the exact names and aliases in your tables. With a small model running on your computer through [Ollama](https://ollama.com), it also understands how you actually write:

| You write | Strata Links suggests |
|---|---|
| "Lea", "LM", "Mme Martin" | Léa Martin |
| "the Northwind deal" | Northwind Rail |
| "Nadia Kaci", in 3 notes | a new person |

- **Private.** Runs locally, works offline, your notes never leave your computer.
- **Polite.** Suggestions always ask first; nothing is linked behind your back.
- **Setup.** Install Ollama, then pick a model in *Welcome & setup* — `qwen2.5:7b` (4.7 GB, best results) or `qwen3:4b` (2.5 GB, lighter). Any chat model you already have works too.

It reads a note a few seconds after you stop typing. **Review → Deep scan with AI** runs it on your whole vault.

---

## Project icons (IBM Carbon)

Projects show an icon from a set of 24 — Portfolio, Rocket, Analytics, Data, Cloud, Code, Goal, Team, Security, AI and more. Choose one per project by clicking its tile in Items.

The plugin ships with outline icons drawn on Carbon's 32 px grid. To use the **official IBM Carbon artwork**:

```bash
cd <your vault>/.obsidian/plugins/strata-links/tools
npm i
node add-carbon-icons.mjs
```

The script imports each icon the Carbon way —

```js
import Rocket from '@carbon/icons/es/rocket/32';
```

— and embeds them into `main.js`, so nothing is ever fetched at runtime. Turn the plugin off and on afterwards. To change the set, edit `tools/carbon-icons.mjs`.

---

## Settings

| Section | Setting | What it does |
|---|---|---|
| **Items** | Item tables · Item graph · Welcome & setup | Quick access |
| **Link past notes** | Scan · Link N notes · Undo · Review… | Link the notes you wrote before, from here |
| **Item linking** | How bold? | What gets linked without asking |
| | Show items as badges and tags | Badges in Live Preview and Reading view |
| | Fill link columns from my notes | Automatic accounts and teammates |
| | Linked items bar | The line at the top of each note |
| **Local AI** | Use the local model · Ollama URL · Model | Your local model |
| | Suggest a new item after | How often a name must appear before it's offered |
| **Scope** | Skip these folders | Default: `Templates` |
| | Dismissed names | Review and restore names you dismissed |
| | Remove every linked-item value | Clean up everything Strata Links wrote |

A single note can opt out with `strata-links: false` in its properties.

---

## Commands

| Command | |
|---|---|
| Open Strata Links | The home — Items, Graph, Review |
| Open items · Open item graph | Straight to a tab |
| Show this note in the item graph | Center the graph on the current note |
| New item… | Create an item from anywhere |
| Show names to decide (side panel) | Every name to check in this note |
| Decide next name | Jump from one underlined name to the next |
| Link all suggestions in this note | Accept every likely name at once |
| Find names with the local model now | Run the AI on this note |
| Fill link columns from my notes | Run automatic links now |
| Find duplicate items | Review and merge |
| Link past notes — review | The Review tab |
| Show dismissed names (this note / all) | Restore what you dismissed |
| Undo the last item linking | Revert the last properties change |
| Remove every linked-item value… | Clean up |
| Welcome & setup | Reopen onboarding |

---

## Your data

- **Items, settings, decisions and graph layout** are stored in `.obsidian/plugins/strata-links/data.json` — synced by Obsidian Sync if you sync plugins.
- **Your notes** only ever gain properties (`people`, `projects`, `accounts`, or your own types' property names). Text is never changed.
- **Everything Strata Links wrote** is tracked, so it can be undone note by note, or removed entirely from Settings — your own values stay.
- **Nothing leaves your computer.** The only network call is to your local Ollama, if enabled.

---

## Troubleshooting

**A view is blank.** Close the tab and reopen it from the ribbon. Strata Links repairs views that get detached from their tab (some plugins do this) and logs `[strata-links] … re-attached` in the console (`Ctrl`/`⌘` + `Shift` + `I`).

**A name isn't linked.** Check *How bold?*, the note's folder isn't in *Skip these folders*, and the name wasn't dismissed (*Dismissed names*). Add the spelling you use to **Also known as**.

**Avatars or badges look huge.** Update to 4.5.1 or later — badges no longer depend on your theme's image styles.

**The AI says Ollama isn't reachable.** Start the Ollama app, then *Check again* in Welcome & setup. The default address is `http://127.0.0.1:11434`.

---

## Credits

- **D3** 3.5.6 — © Mike Bostock, BSD-3-Clause. Bundled privately; no global `d3`.
- **IBM Carbon icons** — © IBM, Apache-2.0.
- **Avatars** — generated locally in the spirit of DiceBear's *Shape Face* style.

Made by **Sene-Kela**. Released under the Apache License 2.0 (see [LICENSE](LICENSE) and [NOTICE](NOTICE)).
