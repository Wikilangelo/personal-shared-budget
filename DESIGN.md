# Personal Shared Budget Design System

This document defines the complete visual direction, interaction philosophy, and UI system for **Personal Shared Budget**.

It is based on the approved mobile mockups and should be treated as the design source of truth for implementation.

## Product Direction

Personal Shared Budget is a premium mobile-first expense tracker focused on:

- personal expenses
- shared expenses
- household clarity
- fast transaction entry
- calm financial overview

The app should feel:

- modern
- soft
- trustworthy
- premium
- emotionally calm
- minimal
- finance-friendly

The app must not feel like:

- enterprise accounting software
- spreadsheet software
- crypto exchange dashboard
- cluttered fintech app
- childish budgeting app
- overdesigned Behance concept

## Visual Direction

The approved mockups are the primary design reference.

The visual style combines:

- Apple Wallet simplicity
- Apple Health spacing
- Linear cleanliness
- modern startup mobile UI
- soft premium fintech aesthetics

Core visual characteristics:

- white and light backgrounds
- large soft cards
- strong typography hierarchy
- clean whitespace
- rounded mobile UI
- subtle shadows
- minimal analytics
- pastel category icons
- calm color usage
- visually breathable layouts
- touch-friendly spacing
- modern iOS-inspired feel

Avoid:

- dark neon UI
- aggressive gradients
- glassmorphism everywhere
- excessive 3D effects
- dense dashboards
- tiny text
- crowded widgets
- too many charts
- overly playful icons
- too much purple everywhere

## Emotional Direction

The interface should feel calm, premium, emotionally lightweight, focused, easy to scan, safe, and reassuring.

Checking finances should not feel stressful. The product should feel closer to a wellness or productivity app than an accounting platform.

The dashboard must be readable in 2 seconds.

Every screen should have:

- one clear focus
- generous spacing
- progressive disclosure
- low cognitive load

## Color Palette

Use color sparingly and consistently. Green is the primary product color, while purple and blue distinguish shared and personal contexts.

### Core Colors

| Token | Value | Usage |
| --- | --- | --- |
| `--color-primary` | `#10B981` | Primary CTA, save actions, income, positive balance, active states |
| `--color-primary-hover` | `#059669` | Hover and pressed primary states |
| `--color-primary-soft` | `#ECFDF5` | Soft selected states and green icon backgrounds |
| `--color-text-primary` | `#0F172A` | Titles, primary amounts, important labels |
| `--color-text-secondary` | `#64748B` | Metadata, dates, secondary labels, helper text |
| `--color-border` | `#E2E8F0` | Card borders, input borders, dividers |
| `--color-background` | `#F8FAFC` | Main app background |
| `--color-background-paper` | `#FFFFFF` | Alternate page background and app shell |
| `--color-card` | `#FFFFFF` | Card surfaces |
| `--color-danger` | `#EF4444` | Expenses, delete actions, negative values |
| `--color-danger-soft` | `#FEF2F2` | Soft expense backgrounds |
| `--color-shared` | `#7C3AED` | Shared expense accent |
| `--color-shared-soft` | `#F3E8FF` | Shared selected and icon backgrounds |
| `--color-personal` | `#2563EB` | Personal expense accent |
| `--color-personal-soft` | `#EFF6FF` | Personal selected and icon backgrounds |
| `--color-income` | `#10B981` | Income values and income states |
| `--color-income-soft` | `#ECFDF5` | Income selected and icon backgrounds |

### Category Colors

Category icons use pastel containers with simple line icons.

| Category | Container | Icon Accent |
| --- | --- | --- |
| Supermarket | `#ECFDF5` | `#10B981` |
| Restaurant | `#FFF7ED` | `#F97316` |
| Transport | `#F3E8FF` or `#EFF6FF` | `#7C3AED` or `#2563EB` |
| House | `#FEF2F2` | `#EF4444` |
| Salary | `#ECFDF5` | `#10B981` |
| Leisure | `#FFF7ED` | `#F97316` |
| Health | `#ECFDF5` | `#22C55E` |
| Subscriptions | `#F3E8FF` | `#7C3AED` |
| Other | `#F1F5F9` | `#64748B` |

Category icons should feel soft and simple. They must not look cartoonish.

## Typography

Primary font:

- Inter

Fallback:

- `system-ui`
- `sans-serif`

Typography should feel modern, clean, highly readable, and Apple-inspired.

### Type Scale

| Role | Size | Weight | Usage |
| --- | --- | --- | --- |
| Page title | `text-xl` | `font-semibold` | Screen headers |
| Section title | `text-sm` or `text-base` | `font-semibold` | Card and section labels |
| Main amount | `text-3xl` or `text-4xl` | `font-bold` | Dashboard totals and key balances |
| Card amount | `text-lg` | `font-semibold` | Summary cards and row amounts |
| Metadata | `text-xs` | regular or medium | Dates, helper text, secondary labels |
| Buttons | `text-sm` | `font-medium` | Primary and secondary actions |

Use `#0F172A` for important text and amounts. Use `#64748B` for supporting information.

## Layout System

The app is mobile-first.

Primary target:

- iPhone-sized screens

Desktop behavior:

- center the app content
- preserve the mobile feel
- avoid stretching layouts into desktop dashboards

### App Container

- Use full width on actual mobile devices.
- Use a max width around `390px` to `430px` for desktop previews.
- Support safe areas at the top and bottom.
- Keep bottom navigation visible and touch-friendly.

### Spacing

| Token | Value | Usage |
| --- | --- | --- |
| Page padding | `20px` to `24px` | Screen horizontal padding |
| Card padding | `16px` | Summary cards, forms, overview cards |
| Small rhythm | `12px` | Tight vertical stacks |
| Medium rhythm | `16px` | Default component spacing |
| Large rhythm | `24px` | Section spacing |
| Screen rhythm | `32px` | Major screen separation when needed |

Prefer more whitespace over denser layouts.

## Visual Density Rules

Avoid:

- too many stacked cards
- too many metrics
- dense filters
- excessive widgets
- overloaded analytics

Prefer:

- focused screens
- breathing room
- progressive disclosure
- visual hierarchy
- clean sections

Each screen should have one primary purpose.

## Shape

| Element | Radius |
| --- | --- |
| Cards | `20px` to `24px` |
| Buttons | `14px` to `16px` |
| Inputs | `14px` to `16px` |
| Icon containers | `12px` to `14px` |
| Floating bottom navigation | rounded top corners |

Rounded corners should feel mobile-native and soft, not bubbly.

## Elevation

Use only subtle shadows, thin borders, and soft elevation.

Cards should feel tactile, soft, and elegant.

Recommended card treatment:

- background: `#FFFFFF`
- border: `1px solid #E2E8F0`
- shadow: `0 10px 30px rgba(15, 23, 42, 0.06)`

Avoid:

- harsh black shadows
- dramatic floating UI
- overdone neumorphism
- heavy contrast between cards and background

## Core Components

### AppShell

Responsibilities:

- mobile-first layout
- centered desktop preview
- safe area support
- bottom navigation
- soft page transitions

Behavior:

- Use `#F8FAFC` or `#FFFFFF` as the page background.
- Keep content visually centered on desktop.
- Ensure enough bottom padding so content is never hidden behind navigation.

### BottomNavigation

Items:

- Dashboard
- Aggiungi
- Transazioni
- Overview

Active states:

- use green for primary active states
- use purple only when the active context is shared or overview-heavy

The add button may feel slightly more prominent, but it must not become oversized or disrupt the navigation rhythm.

Use icon-first labels and compact Italian copy.

### SummaryCard

Used for:

- total expenses
- income
- outcome
- monthly balance
- personal/shared overview

Rules:

- prioritize readability
- show one primary amount
- use one supporting line or compact comparison
- avoid excessive details
- use subtle borders and soft shadows

### TransactionItem

Must include:

- category icon
- title
- scope
- paid by
- amount
- date

Rows should feel like a modern mobile activity feed, not spreadsheet rows.

Guidelines:

- category icon on the left
- title and metadata in the center
- amount and date aligned right
- negative expenses in dark text or danger when emphasis is needed
- income in green
- shared metadata should clearly indicate who paid

### AddTransactionForm

Fields:

- type
- amount
- category
- scope
- paidBy
- date
- note

The form must feel extremely fast, minimize friction, and minimize taps.

Interaction rules:

- type should use a segmented control
- amount should be visually dominant
- category should be quick to select
- scope should clearly distinguish `Personale` and `Condivisa`
- paidBy should use a simple two-option control such as `Tu` and `Partner`
- save action should be fixed near the bottom when useful

### FilterPanel

Fields:

- search
- month
- type
- category
- paidBy
- scope

Filters should stay visually lightweight.

Rules:

- use compact inputs and segmented controls
- avoid dense filter grids
- prioritize the most common filters first
- make reset actions quiet but visible

### CategoryList

Must contain:

- icon
- name
- chevron
- add category action

Rules:

- use soft pastel icon containers
- keep rows airy and touch-friendly
- place `Aggiungi categoria` as a clear action at the bottom
- avoid decorative category art

### OverviewCard

Used for:

- donut chart
- category breakdown
- monthly balance
- personal/shared summary

Analytics must stay minimal and prioritize clarity.

Rules:

- use one main chart per screen
- avoid tiny labels
- keep legends readable
- use calm colors
- show personal/shared comparison with simple bars or compact cards

## Interaction Philosophy

The app should feel instant, smooth, and lightweight.

Interactions should resemble high-end iOS apps and premium startup products.

Animations should support clarity and never distract.

Use Framer Motion sparingly.

Allowed:

- fade
- subtle scale
- smooth route transitions
- soft entrance animations

Avoid:

- bounce everywhere
- exaggerated spring physics
- flashy animations
- animated noise that slows down task completion

Recommended defaults:

- route transition duration: `160ms` to `220ms`
- press scale: `0.98`
- entrance translate: `4px` to `8px`
- easing: soft ease-out

## UX Principles

Adding a transaction should take only a few seconds.

The dashboard must communicate financial status immediately.

Shared expenses must clearly show:

- who paid
- whether the expense is shared
- the personal vs shared distinction

Do not overload users with settings, analytics, or configuration during early usage.

Use progressive disclosure for secondary details.

## Copy Tone

Use Italian labels.

Tone:

- short
- calm
- clean
- modern

Approved examples:

- Dashboard
- Aggiungi transazione
- Transazioni
- Overview mese
- Filtri e ricerca
- Categorie
- Spese totali
- Entrate
- Uscite
- Personali
- Condivise
- Pagato da
- Tu
- Partner
- Salva transazione

Avoid long explanatory copy inside the interface. The UI should explain itself through hierarchy and clear controls.

## Screen Guidance

### Dashboard

Purpose:

- show the user's monthly financial status in 2 seconds

Recommended structure:

- top app header
- month selector
- primary spending summary card
- personal/shared cards
- income/outcome cards
- monthly balance card
- latest transactions

Do not overload the dashboard with charts. One compact trend or simple visual cue is enough.

### Add Transaction

Purpose:

- enter a transaction quickly

Recommended structure:

- close action
- title
- save/check action
- type segmented control
- large amount input
- category selector
- scope selector
- paidBy selector
- date input
- optional note
- primary save CTA

This screen should feel focused and frictionless.

### Transactions

Purpose:

- review and search transaction history

Recommended structure:

- title
- filter action
- search field
- lightweight filter chips
- month grouping
- transaction feed

The list must stay readable and airy.

### Overview

Purpose:

- give a calm monthly breakdown

Recommended structure:

- title
- month controls
- category chart
- readable category legend
- personal/shared comparison

Analytics should support understanding, not invite over-analysis.

### Filters

Purpose:

- refine transaction history quickly

Recommended structure:

- close action
- title
- search input
- period selector
- type segmented control
- category selector
- paidBy selector
- scope segmented control
- primary result CTA
- quiet reset action

### Categories

Purpose:

- manage transaction categories

Recommended structure:

- title
- edit action
- category rows
- add category action

Keep this screen extremely simple.

## Technical Implementation Notes

- Prefer reusable components.
- Avoid duplicated styles.
- Use design tokens.
- Use Tailwind config or CSS variables.
- Keep components clean and typed.
- Avoid hardcoded random values.
- Maintain strict visual consistency.
- Mock data is allowed until the Supabase integration phase.

Recommended implementation approach:

- define colors, radii, shadows, and spacing as tokens
- map tokens into Tailwind theme values where possible
- create shared primitives for cards, buttons, inputs, segmented controls, and icon containers
- keep chart usage minimal and visually consistent
- use Lucide icons where suitable
- keep all user-facing copy in Italian

## Quality Checklist

Before a UI change is considered complete, verify:

- the screen works first on mobile
- the desktop view preserves the mobile product feel
- the page has one clear focus
- text hierarchy is obvious at a glance
- tap targets are comfortable
- transaction entry remains fast
- personal/shared states are visually distinct
- colors match the approved palette
- shadows are subtle
- analytics are minimal
- labels are in Italian
- no screen feels like a spreadsheet, accounting tool, crypto dashboard, or dense finance app
