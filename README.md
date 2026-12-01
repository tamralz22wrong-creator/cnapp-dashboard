# CNAPP Dashboard (AccuKnox Front-End Trainee Assignment)

A dashboard page built with React, Vite and Zustand. The page is built from a JSON file of categories and widgets. You can add widgets, remove widgets and search them.


## Features

- **JSON-driven.** `src/data/dashboard.json` defines the categories and the widgets in each one (CSPM Executive Dashboard, CWPP Dashboard, Registry Scan, Tickets). The page renders from this data.
- **Add a widget.** Click `+ Add Widget` in a category, or the `Add Widget +` button at the top. Pick the category tab, type a widget name and widget text, click `Add to list`, then `Confirm`. The widget appears in that category.
- **Remove a widget.** Click the `×` on a widget. You can also open the Add Widget panel, uncheck a widget in the category list and click `Confirm`.
- **Search.** The search box at the top filters all widgets by name or text across every category.
- **State.** Zustand holds the data (`src/store/useDashboardStore.js`) and saves it in `localStorage`, so changes survive a reload. The `Reset` button restores the original JSON.
- Widget content is plain text, as the assignment allows.

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

Production build and preview:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  data/dashboard.json          categories and widgets
  store/useDashboardStore.js   Zustand store (add, remove, apply selection, search, reset)
  components/
    Category.jsx               one category and its widget grid
    Widget.jsx                 a widget card with a remove button
    AddWidgetPanel.jsx         side panel with category tabs, checklist and new-widget form
  App.jsx                      top bar, search, page layout
```

## Deploy

The build output is a static site in `dist/`. Vercel and Netlify detect Vite automatically (build command `npm run build`, output directory `dist`).
