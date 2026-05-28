# Startup Viability Studio

![Startup Viability Studio banner](assets/banner.svg)

A dependency-free stakeholder-focused web app for testing whether a startup idea is likely to work.

## Why this stands out

Most startup validation tools stop at a score, canvas, or checklist. Startup Viability Studio treats validation as a stakeholder decision: customers need proof of ROI, investors need upside and defensibility, teams need execution clarity, partners need operational confidence, and regulators need responsible controls.

Open `index.html` and try it immediately. No API keys, account, build tool, or backend required.

## What it does

- Captures the idea, customer, business model, and core promise.
- Scores the startup across desirability, feasibility, viability, defensibility, timing, and risk.
- Shows stakeholder-specific support for founders, investors, customers, team members, partners, and regulators.
- Adds a stakeholder decision gate board with power, urgency, friction, and support signals.
- Provides a stakeholder playbook with yes conditions, objections, required proof, and pitch angles.
- Includes a competitor matrix and Blue Ocean-style signal for crowding, innovation, differentiation, trust gaps, and price gaps.
- Adds an evidence ledger that converts stakeholder objections into proof requirements.
- Includes a negotiation simulator, alignment score, and auto-prioritized decision meeting agenda.
- Saves portfolio snapshots so multiple startup ideas can be ranked by a committee-style rubric.
- Exports and imports workspace JSON for sharing validation work.
- Generates a GitHub issue pack from the highest-priority proof gaps.
- Plans launch validation with TAM/SAM/SOM, search intent, landing page copy, interview scripts, and KPI thresholds.
- Measures PMF with the Sean Ellis 40% test and generates a survey template.
- Designs lean validation experiments such as fake-door, concierge, Wizard of Oz, pricing, and partner pilots.
- Stress-tests simple financial assumptions for month-12 revenue, gross profit, break-even customers, and runway.
- Generates a stakeholder-ready recommendation memo, commitments table, decision-room script, and next experiments.
- Saves work in the browser with `localStorage`.

## How to run

Open `index.html` in a browser. No install step is required.

To try sample data, import `examples/grocery-ai-workspace.json` from the Dashboard import button.

## Files

- `index.html` - app structure and accessible controls.
- `styles.css` - responsive UI, dashboard layout, stakeholder cards, and report styling.
- `app.js` - scoring model, state management, scenario math, and interactions.
- `ROADMAP.md` - differentiators and future product direction.
- `.github/` - issue templates, pull request template, and static check workflow.
- `docs/` - competitor research, GitHub growth playbook, and stakeholder framework.
- `docs/GITHUB_SEO.md` - GitHub discoverability and publishing checklist.
- `examples/` - importable sample workspaces.
- `assets/` - repository visuals.

## Competitive inspiration

This project was benchmarked against open GitHub projects in the startup idea validation space. The most relevant missing patterns were competitor analysis, Blue Ocean-style differentiation scoring, stronger documentation, and repository hygiene.

See [docs/COMPETITOR_RESEARCH.md](docs/COMPETITOR_RESEARCH.md) for the research summary.
