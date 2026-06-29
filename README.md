# WPML Pace Tracker

A front-end prototype for an internal support productivity tool designed during my work at OTGS, the company behind WPML.

The goal was to help support team members track their ticket pace, daily output, monthly goals, days off, and extra non-ticket work in a simple dashboard.

This project was never officially implemented internally, but it represents a product initiative I identified, designed, and prototyped based on a real operational need.

**Live project:** https://pace-tracker-94.netlify.app

## Preview

### Dashboard

![WPML Pace Tracker dashboard](https://i.ibb.co/MxTc1nbH/Screenshot-2026-06-29-at-15-17-44.jpg)

### Workweek and days off settings

![WPML Pace Tracker calendar settings](https://i.ibb.co/FkNjVc83/Screenshot-2026-06-29-at-15-17-54.jpg)

## Why I built this

As a WPML support specialist, I worked in a ticket-based environment where supporters needed to keep track of daily pace, monthly goals, chats, forum tickets, time off, and additional internal tasks.

The existing workflow made it difficult to quickly answer questions like:

- Am I on track this month?
- How many tickets did I complete today?
- How many tickets are left to reach my monthly target?
- How do days off affect my required pace?
- How much time was spent on work outside regular tickets?

I created this prototype to explore how a lightweight internal tool could make that information easier to track and act on.

## Features

- Dashboard for tracking ticket pace and monthly progress
- Quick-add form for saving support tickets by URL
- Ticket type selection for Forum and Chat work
- Date-based ticket logging
- Monthly navigation
- Daily ticket count
- Daily average calculation
- Monthly goal and remaining ticket calculation
- Configurable daily goal
- Extra task hours tracking
- Workweek selector
- Calendar interface for selecting days off
- All tickets view organized by week and day
- Responsive UI built with reusable cards and components

## Tech stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React

## Product thinking

This project was a product idea based on firsthand experience inside a support workflow.

The core problem was visibility. Supporters could complete many different types of work during a month, but it was not always easy to understand how daily activity translated into monthly progress.

The prototype focuses on:

- Reducing manual tracking
- Making pace visible at a glance
- Accounting for days off and extra internal work
- Separating different types of support work
- Turning operational goals into a clear dashboard
- Helping individual contributors self-manage their workload

## Technical highlights

The app uses React state to manage tickets, month navigation, and monthly settings. Ticket URLs are converted into readable ticket titles, allowing users to quickly paste a support link and add it to their daily log.

The dashboard calculates monthly progress based on configured goals, workdays, days off, tickets completed, and the current month. The settings page includes a workweek selector and a calendar-style interface for selecting non-working days.

Routing is handled with React Router, with separate views for the main dashboard, settings, and the full ticket list.

## What this project demonstrates

This project demonstrates skills that are useful in product-focused front-end work:

- Identifying a workflow problem from real professional experience
- Translating an internal process into a usable interface
- Designing a dashboard around actionable metrics
- Building a React prototype with reusable components
- Managing state across multiple views
- Structuring UI around real user needs rather than decorative screens
- Thinking beyond implementation and toward adoption, usefulness, and team workflow

## Getting started

Clone the repository:

```bash
git clone https://github.com/lucas-bids/wpml-pace-tracker.git
cd wpml-pace-tracker
````

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

## Available scripts

Run the local development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run linting:

```bash
npm run lint
```

## Project structure

```bash
src/
  components/
    ui/
      Card.tsx
    DayTicketsCard.tsx
    MonthStatsCard.tsx
    Navigation.tsx
    QuickAddCard.tsx
  pages/
    AllTickets.tsx
    Settings.tsx
  App.tsx
  AppRouter.tsx
  index.tsx
  index.css
```

Key files:

* `AppRouter.tsx` manages routing, tickets, current month, and monthly settings.
* `App.tsx` renders the main dashboard and settings view.
* `QuickAddCard.tsx` handles fast ticket entry.
* `MonthStatsCard.tsx` calculates and displays progress metrics.
* `Settings.tsx` manages daily goals, extra task hours, workweek selection, and days off.
* `AllTickets.tsx` displays tickets organized by week and day.
* `Card.tsx` provides a reusable layout component for the interface.

## Status

This is a prototype and portfolio project.

It was created as an internal tool initiative while working at OTGS, but it was not officially adopted or implemented by the company.

## Future improvements

Potential next steps for this project:

* Persist ticket data with local storage or a backend
* Add authentication for individual supporters
* Connect with real ticket data from support systems
* Add charts for weekly and monthly trends
* Add filters by ticket type
* Add export functionality for monthly reports
* Add team-level dashboards for support managers
* Improve accessibility and keyboard navigation
* Add automated tests for calculations and UI behavior

## About

WPML Pace Tracker is a product-oriented front-end prototype focused on internal tooling, support operations, and workflow visibility.

It reflects my interest in building practical software that improves how teams work, not only how interfaces look.

```
```
