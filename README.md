# #152 Flagship AI Ecosystem — Advanced

The capstone of the TOUSI 152-project build: one central dashboard for the entire ecosystem — all 152 projects, the 25-agent roster, and a local assistant that executes real commands. One offline HTML file, no server, no account, no network.

**Built by MITHAIGHAR TOUFIQ**

## What it is

Project #152 of 152 (Advanced level), and deliberately the biggest of the set. It is the TOUSI home screen: the place where the whole build is visible at once and where Boss can drive tasks, notes, search, and calculations by typing (or speaking) commands.

## Features

### Project explorer
- All **152 projects embedded** in the file (number, name, level — taken from the build manifest), shown in original sequence order #1 -> #152.
- Filter by level — Beginner (54), Intermediate (89), Advanced (9) — and live search by name or number, with a showing-count line.

### Agent roster
- The **25 TOUSI agents** with names and roles (Core orchestrator, Email, LinkedIn, WhatsApp, Research, Code, Design, Finance, Calendar, Voice, Vision, Data, Security, Home, Study, Career, Client, Content, Translation, Memory, Device, Automation, Shopping, Travel, Health).
- Statuses (Active / Idle / Standby) and "last action" lines are **simulated locally and labelled as simulation** in the UI. A "Simulate activity tick" button advances the simulation. No agent is actually connected from this page.

### TOUSI assistant — local rule-based command engine
Not a cloud LLM: a deterministic command parser that executes against the page's real data. Commands include:
- `help` — full capability list
- `find blockchain` — search the 152 projects (also drives the explorer)
- `project 93` — details of one project
- `how many beginner / intermediate / advanced / projects / agents / tasks / notes`
- `show advanced` — filter the explorer from chat
- `calc (152-54)*3` — safe calculator (own recursive-descent parser, no `eval`); bare expressions like `2+3*4` also work
- `add task …` · `list tasks` · `done 1` · `delete task 1` · `clear tasks`
- `note …` · `list notes` · `delete note 1` · `clear notes`
- `agents` · `stats` · `time` · `date` · `who built you`
- Unknown input gets an honest "I did not understand" plus pointers — it never fakes an answer.
- Quick-command chips for one-tap use.

### Voice
- **Voice input** via the Web Speech API (`SpeechRecognition`) where the browser supports it (Chrome/Edge); spoken commands run through the same engine.
- **Spoken replies** via `speechSynthesis`, off by default, toggle in the UI.
- Graceful fallback: unsupported browsers get a clear message and the Mic button disables; typing always works.

### Tasks, notes, system
- Task and note panels with full CRUD in the UI as well as via chat; both persist in `localStorage`.
- System panel: project counts, agent count, task/note totals, approximate app storage usage, session uptime, and honest engine/network labelling.
- Credit **Built by MITHAIGHAR TOUFIQ** is prominent in the header credit block, the footer, the assistant's greeting, and this README.

## How to run

Open `index.html` in any modern browser (`file://` works). For voice input use Chrome or Edge and allow microphone access; everything else works in any browser, fully offline.

Try: `help` -> `find learning` -> `how many advanced` -> `add task review flagship` -> `calc 152*3` -> `stats`.

## Architecture

- One self-contained `index.html`: inline CSS/JS, inline SVG TOUSI core logo, zero external references.
- The 152-project catalogue is embedded as a compact data array generated from the build manifest.
- Assistant = ordered rule matcher over normalised input, calling the same functions as the UI buttons (single source of truth for tasks/notes/search).
- Calculator is a hand-written recursive-descent parser supporting `+ - * / % ^`, parentheses, and unary minus, with division-by-zero and syntax errors reported clearly.
- Persistence: `localStorage` keys `tousi152-tasks-v1` / `tousi152-notes-v1`. Core logic exposed as `window.TousiApp` for testing.

## Tech

HTML5, CSS3, vanilla JavaScript, Web Speech API (recognition + synthesis) with fallbacks, `localStorage`. No libraries, no CDN, no fonts, no images, no APIs.

## Honest limits

- **The assistant is rule-based, not an LLM.** It executes the documented commands reliably and refuses the rest honestly; it cannot hold an open-ended conversation or answer general-knowledge questions.
- **Agent statuses are simulated.** The roster reflects the TOUSI ecosystem design; this page does not run, connect to, or control any real agent.
- The explorer is a catalogue view: it lists the 152 projects but does not launch them (each project is its own standalone file).
- Voice input depends on browser support and, in Chrome, a network speech service — the one feature that is not fully offline; it is optional and clearly labelled when unavailable.
- Tasks/notes are per-browser `localStorage`; clearing site data removes them. There is no sync or backup.

---

Built by MITHAIGHAR TOUFIQ
