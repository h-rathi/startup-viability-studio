# Competitor Research

Research date: 2026-05-28

## GitHub competitors and adjacent projects

### VettIQ

AI-powered startup validation with market analysis, competitor research, risk assessment, strategic advice, Streamlit UI, FastAPI backend, and LangGraph workflows.

Useful pattern: automated market and risk intelligence.

Gap this project targets: VettIQ is analysis-heavy; Startup Viability Studio is stakeholder-decision-heavy and works without APIs.

### business-idea-multi-agent

Multi-agent idea generator and evaluator with ideation, competitor analysis, Blue Ocean scoring, critic/risk assessment, and documentation generation.

Useful pattern: weighted market saturation, innovation, and differentiation scoring.

Gap this project targets: adds stakeholder negotiation, evidence ledger, portfolio snapshots, and issue generation.

### idea-validation-agents

Agent workflow for brainstorming, market analysis, and go-to-market strategy.

Useful pattern: developer-friendly AI assistant workflow.

Gap this project targets: browser-first static app that can be used immediately by nontechnical stakeholders.

### LaunchLens-style validators

Fast CLI validation tools provide instant verdicts, competitor lookup, and alternatives.

Useful pattern: speed and decisive output.

Gap this project targets: richer stakeholder reasoning and reusable validation artifacts.

### YC idea matcher

Matches an idea against similar YC-backed companies using embeddings.

Useful pattern: similarity search helps users understand whether an idea is novel or already funded.

Gap this project targets: no database or API dependency; instead, users can compare their own saved idea portfolio locally.

### CreateMVP

Generates detailed MVP planning artifacts including PRDs, implementation docs, system flow, and project status templates.

Useful pattern: strong generated deliverables and self-hosted positioning.

Gap this project targets: validation-first outputs before implementation planning.

## Feature decisions from research

- Add a Market tab for competitor analysis and Blue Ocean-style scoring.
- Add an Evidence tab so claims can be tied to stakeholder proof.
- Add an Alignment tab to simulate decision meetings.
- Add a Portfolio tab to compare ideas across viability, alignment, market opening, and risk.
- Add export/import so users can share local validation work.
- Add issue-pack generation so proof gaps become contributor-friendly GitHub issues.
- Add PMF survey scoring and lean experiment templates, because many validation guides emphasize the Sean Ellis 40% test, fake-door tests, concierge MVPs, and Wizard of Oz MVPs.
