# Setup Guide

## Prerequisites

- Node.js (v18 or higher recommended)
- npm

## Running the Backend

```bash
cd server
npm install
npm run dev
```

The API will start on `http://localhost:3001`.

Data is stored in `server/data/todos.json` (auto-created on first run).

## Running the Frontend

```bash
cd client
npm install
npm run dev
```

The frontend will start on `http://localhost:3000`.

## Running Both

Open two terminal windows:

**Terminal 1 (Backend):**
```bash
cd server
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```

Then open `http://localhost:3000` in your browser.

## Project Structure

```
/server
  index.js              — Express app entry point
  routes/todos.js       — All todo API routes
  data/todos.json       — Persisted data (auto-created)
  utils/fileStore.js    — Read/write helpers for todos.json

/client
  /src
    /pages
      ShelfPage.jsx     — The Shelf (home page)
      BookPage.jsx      — The Book (detail page)
      NotFoundPage.jsx  — 404 page
    /components
      BookSpine.jsx     — Spine view book item
      BookCard.jsx      — Card view book item
      AddBookModal.jsx  — Create book modal
      GenreSidebar.jsx  — Genre filter sidebar
      Toolbar.jsx       — Search, sort, view toggle
      OpenBookSpread.jsx — Two-page detail layout
      ActionBar.jsx     — Detail page action buttons
      StatusBadge.jsx   — Status indicator badge
    /api
      todosApi.js       — API fetch helpers
    /styles
      global.css        — Design system, reset, typography
      shelf.css         — Shelf page styles
      book.css          — Book detail page styles
      modal.css         — Add book modal styles
      components.css    — Shared component styles
    App.jsx             — React Router setup
    main.jsx            — Entry point

/docs
  FEATURES.md           — Feature list
  DESIGN.md             — Design system documentation
  API.md                — API endpoint documentation
  SETUP.md              — This file
```
