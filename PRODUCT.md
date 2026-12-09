# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

(Also packaged as a PWA and as an Android Trusted Web Activity that renders the same web app; the design language is web, not native.)

## Users

Primary: financial advisors who meet private clients in appointments — independent wealth advisors (CGP), bank branch advisors, credit and life-insurance brokers. No single profile is prioritized yet. Their job: understand a client's financial situation before the meeting, run a more relevant appointment, and follow up at the right time.

Secondary: the advisor's clients (private individuals), who receive an invitation link and answer the questionnaire on their own device, usually without an account and often on mobile. They never see the advisor dashboard.

Tertiary: recruiters and lead developers evaluating the author's work through the live demo and the GitHub repository.

## Product Purpose

FinMate lets an advisor send a client a questionnaire before the appointment. The client answers; FinMate scores the answers and produces a qualification: a score, three priorities and points of vigilance. The advisor walks into the meeting prepared, then tracks the client's progress over time and plans follow-ups.

Success: the advisor spends less time preparing, holds a more relevant meeting, and converts and follows up more clients.

## Positioning

What a generic form tool (Typeform, Google Forms) or a generic CRM cannot truthfully claim:

- **Ready-made financial scoring**: questions and scoring (budget, emergency savings, debt management, etc.) are built for the advisory trade; the advisor builds nothing.
- **Appointment preparation**: the output is a meeting brief (priorities, vigilance points), not raw answers.
- **A client-side experience that is engaging rather than austere**: gamified scenarios and score (the "Bank Quest" component).
- **Tracking over time**: the client's progress is compared from one appointment to the next.

## Operating Context

- Advisor side: desktop during preparation and admin, phone between appointments. Workflow: invite client (link or email) → client answers → read client sheet and score → appointment → follow-up timeline and alerts.
- Client side: a single invitation link (token), opened mostly on mobile, answered in a few minutes, no login.
- Advisor tools: client list and import (spreadsheet), invitations, questionnaires and question bank, analytics, settings, subscription.

## Capabilities and Constraints

- Plans: Free (up to 5 clients, invitation links only, no invitation emails), Solo (50 clients, 100 invitation emails/month), Pro (200 clients, 500/month), Cabinet (unlimited clients, 2000/month). Prices and limits live in code (`frontend/src/lib/planAccess.js`) and Stripe.
- 14-day free trial mentioned at registration.
- Bilingual FR / EN today, with automatic translation of questions. Not a binding commitment.
- GDPR features: timestamped consents, audit log, data export, account deletion, cookie consent.
- Stack is established: React 19 + Vite + Tailwind CSS, Supabase backend. Redesign stays within it.
- Status: launched and looking for users; **no paying users yet**.

## Brand Commitments

None binding. The user confirmed the name "FinMate", the "FM" logo and the FR/EN bilingualism may all be reconsidered. Current copy is French-first.

## Evidence on Hand

- Live app and a working demo route (`/demo`) with a simulated client profile.
- Screenshots: `docs/screenshots/home.png`, `docs/screenshots/demo.png`.
- **No customers, testimonials, logos, case studies or press exist. Never fabricate any.**
- The homepage figures (-30% preparation time, +22%, +2h saved per advisor per week) are **estimates, not measurements**. Any future use must present them as estimates or drop them.

## Product Principles

1. **Advisor's time first**: every screen should shorten the path from client answer to meeting decision.
2. **Earn trust in a regulated trade**: no unsourced claims, clear handling of personal financial data, sober confidence over hype.
3. **Two audiences, two registers**: a dense, precise working tool for the advisor; a light, engaging, mobile-first experience for the client.
4. **Show the output, not the promise**: the score, priorities and client sheet are the product's best argument.
