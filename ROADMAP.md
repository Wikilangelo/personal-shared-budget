# Personal Shared Budget Roadmap

This roadmap defines the implementation phases for building **Personal Shared Budget** from project setup to production readiness.

## Phase 01 — Project Bootstrap

Goals:

- setup Next.js
- setup TypeScript
- setup Tailwind
- setup shadcn/ui
- setup Framer Motion
- setup routing
- app shell
- bottom navigation

Deliverables:

- working routes
- responsive shell
- placeholder pages

## Phase 02 — Design System

Goals:

- create reusable UI primitives
- define colors
- define spacing
- define cards, buttons, and inputs
- create transaction item component
- create summary cards

Deliverables:

- `DESIGN.md`
- reusable components

## Phase 03 — Core Product UI

Goals:

- dashboard
- add transaction screen
- transactions list
- overview page
- filters page
- categories page

Data:

- mock only

Deliverables:

- complete mock-data UI for the core app screens

## Phase 04 — State & Data Architecture

Goals:

- domain models
- typed mock data
- state structure
- local services

Deliverables:

- `Transaction` model
- `Account` model
- `Category` model
- typed mock data
- local data access layer

## Phase 05 — Local CRUD Flow

Goals:

- create transaction
- edit transaction
- delete transaction
- local persistence

Deliverables:

- fully working local MVP

## Phase 06 — Supabase Integration

Goals:

- auth
- database
- CRUD persistence
- RLS basics

Deliverables:

- real backend integration
- authenticated persistence
- baseline row-level security policies

## Phase 07 — Shared Expense Logic

Goals:

- personal/shared logic
- paidBy logic
- shared balance calculation

Deliverables:

- household finance foundation
- clear personal vs shared expense behavior
- shared balance summary

## Phase 08 — Analytics & Filters

Goals:

- filters
- overview
- charts
- category analytics

Deliverables:

- useful monthly overview
- transaction filtering
- category breakdowns

## Phase 09 — Polish

Goals:

- animations
- empty states
- loading states
- tablet responsiveness
- desktop refinement

Deliverables:

- production-quality UX
- refined responsive behavior
- polished app states

## Phase 10 — Production Readiness

Goals:

- testing
- cleanup
- performance
- README
- deploy

Deliverables:

- deploy-ready application
- updated project documentation
- final QA pass
