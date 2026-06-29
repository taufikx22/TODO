# Features

## The Shelf (Home Page)

- **Book Spine View** — Default view displaying todos as vertical book spines on wooden shelves, grouped by status (To Read, Currently Reading, Finished)
- **Card View** — Alternative list view showing todos as library index cards with genre tags, priority, due dates, and notes excerpts
- **Genre Sidebar** — Filter books by genre category (Fiction, Non-Fiction, Mystery, Self-Help, Science, History, Uncategorized)
- **Search** — Search books by title or tags using the card catalogue search box
- **Sort** — Sort by Date Added, Due Date, Title (A–Z), or Priority
- - **Add Book Modal** — Create new todos via a library-card-envelope styled modal with fields for title, multiple genres, priority/spine thickness, due date, notes, and tags
- - **Quick Complete** — Right-click a spine to mark as finished or change status via context menu
- - **Delete Book** — Remove books via context menu with inline confirmation
- - **Currently Reading** — Multiple books can be read concurrently. All active books are shown in the sidebar widget and grouped on the main page bookshelf, which includes a dedicated dashed placeholder spine for quickly adding books to the reading list.
- **Overdue Indicator** — Books past their due date display a torn-top visual effect on spines
- **Empty State** — Bare wooden shelf illustration when no books exist

## The Book (Detail Page)

- **Open Book Layout** — Two-page spread: left page shows details, right page shows marginalia (notes)
- **Inline Title Edit** — Double-click the title to edit it in place
- **Inline Notes Edit** — Click the notes area to edit with a ruled-paper styled textarea
- **Status Toggle** — Change status (To Read → Reading → Finished) via bookmark-shaped action bar buttons
- **Delete with Confirmation** — Delete book with inline "Are you sure?" confirmation
- **Book Not Found** — "WITHDRAWN" library card displayed for invalid/missing book IDs

## Global

- **Persistent Storage** — All data persisted to a JSON file on disk (no database)
- **Toast Notifications** — Error/success messages styled as cards falling from the top
- **Animations** — Book hover, add, complete, delete, modal open, page transitions all animated
- **Reduced Motion** — All animations respect `prefers-reduced-motion` preference
- **Responsive** — Sidebar collapses on mobile; book spread stacks vertically
