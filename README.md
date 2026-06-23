# FiberFlow Control Tower

FiberFlow Control Tower is a polished React + TypeScript demo app for managing network infrastructure delivery across fiber builds, vendor handoffs, documentation readiness, project risk, and downstream stakeholder communication.

## Product Overview

The app presents a Google Cloud-inspired, non-branded command center for Technical Program Managers who coordinate large-scale network delivery. It uses local mock data to model real TPM workflows across planning, vendor kickoff, permitting, construction, splicing and testing, handover documentation, and delivered infrastructure.

## Why I Built This

Network infrastructure programs often depend on fragmented signals: vendor status calls, test result packages, permit updates, engineering dependencies, and downstream activation plans. FiberFlow brings those signals into one operating view so a TPM can identify risk, drive accountability, and keep stakeholders aligned before project slips become customer or capacity impacts.

## Mapping to a Network Infrastructure TPM Role

- Planning: route planning, diversity review, commercial readiness, and milestone alignment.
- Vendor coordination: vendor blocker tracking, SLA health, escalation counts, and open asks.
- Delivery tracking: Kanban-style stage management from kickoff through activation.
- Risk management: rule-based scoring for due dates, blockers, documentation readiness, permitting delays, and stage age.
- Documentation handoff: LOA/CFA, DLR, completion notices, test results, drawings, as-builts, internal review, and downstream handoff.
- Test result tracking: missing or in-review test documentation is surfaced as delivery risk.
- Stakeholder communication: weekly TPM status updates and meeting mode summarize actions, decisions, and downstream impacts.

## Features

- Command center overview with animated fiber-line background and executive KPIs.
- SVG-based animated network map with clickable routes for Thornton, Atlanta, Addison, Dallas, Phoenix, Miami, Sao Paulo, and Santiago.
- Project delivery pipeline across seven TPM delivery stages.
- Right-side project detail drawer for route, vendor, dependencies, blockers, downstream teams, and next TPM actions.
- Handover documentation tracker with readiness ring, table, owners, status, dates, notes, and critical document warning panel.
- Rule-based risk intelligence panel with top drivers, recommended action, and downstream impact.
- Vendor command center with Recharts performance visualization.
- Weekly status update generator with copy-to-clipboard behavior.
- Meeting Mode for weekly project status reviews.
- Fully responsive light-mode UI with Tailwind CSS, Framer Motion, Lucide icons, and Recharts.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- Recharts
- Local mock data only

## How To Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Deploying On Render

This repository includes a `render.yaml` Blueprint for a Render static site.

Render settings:

- Runtime: Static Site
- Build command: `npm ci && npm run build`
- Publish directory: `dist`
- Node version: `22.12.0`
- SPA routing: all paths rewrite to `/index.html`

To deploy:

1. Push this repository to GitHub.
2. In Render, choose **New +** then **Blueprint**.
3. Connect the GitHub repository.
4. Render will read `render.yaml` and create the static site automatically.

## Future Enhancements

- Real vendor API integration.
- Document ingestion for LOA/CFA, DLR, test results, and technical drawings.
- Automated risk alerts.
- Integration with Jira/Confluence.
- Calendar-based project status reminders.
- Real-time stakeholder notifications.
