# The Reading Nook — Personal Library Todo App

A cozy, literary-themed full-stack todo application designed to look and feel like a personal library or study room. Instead of completing sterile "tasks," users manage and organize their reading stack as **Books**.

---

## 1. Screenshots

### The Shelf (Spine View)
The primary visual experience of the application shows books sitting on real wooden shelves grouped by status, with customizable genres deciding spine colors and overdue books featuring torn page tops.

![The Shelf - Spine View](./documentation/screenshots/landing_page.jpg)

### The Shelf (Card View)
An alternative view styled as a card catalogue index card, complete with genre badges, index card folds, and vintage rubber completion stamps.

![The Shelf - Card View](./documentation/screenshots/sticky_note_view.jpg)

### Add Book envelope modal
Styled as a library envelope card where users select title, multiple genres via checkboxes, spine thickness (priority), due date (return by), tags, and marginalia notes.

![Add Book Envelope Modal](./documentation/screenshots/adding_book.jpg)

### Edit details modal
An options flow letting users update all selected book parameters seamlessly.

![Edit Details Modal](./documentation/screenshots/edit_details.jpg)

### The Book Spread (Single Book Page)
A dual-page open book layout. The left page lists the metadata details (genre, priority, return by, status stamps), while the right page holds ruled paper for marginalia notes supporting inline double-click editing.

![The Book Detail Page](./documentation/screenshots/book_notes_updates.png)

---

## 2. Features

- **Bookshelf Spine View**: Renders tasks vertically side by side. Completed books shrink slightly with a gold leaf cover; overdue books feature a jagged, torn-page top.
- **Dashed Spine Add Slot**: Quickly start reading by clicking the placeholder dashed book spine directly in the Currently Reading row.
- **Card Catalogue List View**: Alternate toggle to library card style with rubber-stamp done checkbox animation.
- **Cozy Dark Mahogany Sidebar**: A premium warm wooden sidebar widget displaying all concurrent books in progress, lamp SVG glow illustration, and live genre counter stats.
- **Multi-Genre Tagging**: Books can belong to multiple categories (e.g., Fiction + Mystery), with primary colors mapped based on the primary genre.
- **Concurrent Reading**: Multiple books can be read in progress at the same time.
- **Open Book Details Page**: Centered book spine crease shadow, inline editable title, and ruled paper notes sheet auto-saving on blur.
- **Bookmark Actions**: Shelf footer action bar styled as colored hanging bookmarks for toggling status, editing, deleting, or going back.

---

## 3. Tech Stack

- **Frontend**: React (Vite, React Router v6 for real multi-route navigation, custom Vanilla CSS layouts).
- **Backend**: Node.js + Express.js API.
- **Database/Persistence**: Synchronous JSON flat-file storage (`backend/data/todos.json`).
- **Styling**: Handcrafted CSS grids, repeating linear-gradients, clip-paths, and SVG filters. No Tailwind or component libraries.

---

## 4. Architecture & Folder Structure

```mermaid
graph TD
    subgraph Frontend [React Frontend - Port 3000]
        App[App.jsx React Router] --> ShelfPage[ShelfPage.jsx]
        App --> BookPage[BookPage.jsx]
        App --> NotFoundPage[NotFoundPage.jsx]
        
        ShelfPage --> GenreSidebar[GenreSidebar.jsx]
        ShelfPage --> Toolbar[Toolbar.jsx]
        ShelfPage --> BookSpine[BookSpine.jsx]
        ShelfPage --> BookCard[BookCard.jsx]
        ShelfPage --> AddBookModal[AddBookModal.jsx]
        
        BookPage --> OpenBookSpread[OpenBookSpread.jsx]
        BookPage --> ActionBar[ActionBar.jsx]
        OpenBookSpread --> StatusBadge[StatusBadge.jsx]
        
        API_Client[api/todosApi.js] --> fetch[Fetch Requests]
    end

    subgraph Backend [Express API Server - Port 3001]
        Server[index.js] --> Routes[routes/todos.js]
        Routes --> FileStore[utils/fileStore.js]
        FileStore --> JSONFile[(backend/data/todos.json)]
    end

    API_Client <-->|HTTP Requests / CORS| Server
```

### Folder Structure
```
.
├── backend/
│   ├── data/
│   │   └── todos.json          # Persistent database file
│   ├── routes/
│   │   └── todos.js            # Express API controllers
│   ├── utils/
│   │   └── fileStore.js        # Safe reading/writing helpers
│   ├── index.js                # Express app server entry point
│   └── package.json
├── documentation/
│   ├── screenshots/
│   │   ├── adding_book.jpg
│   │   ├── book_notes_updates.png
│   │   ├── edit_details.jpg
│   │   ├── landing_page.jpg
│   │   └── sticky_note_view.jpg
│   ├── API.md                  # API endpoints documentation
│   ├── DESIGN.md               # Visual palette & tokens
│   ├── FEATURES.md             # Functional breakdown
│   └── SETUP.md                # Running instructions
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── todosApi.js     # Data fetching client
│   │   ├── components/
│   │   │   ├── ActionBar.jsx
│   │   │   ├── AddBookModal.jsx
│   │   │   ├── BookCard.jsx
│   │   │   ├── BookSpine.jsx
│   │   │   ├── GenreSidebar.jsx
│   │   │   ├── OpenBookSpread.jsx
│   │   │   ├── StatusBadge.jsx
│   │   │   └── Toolbar.jsx
│   │   ├── pages/
│   │   │   ├── BookPage.jsx
│   │   │   ├── NotFoundPage.jsx
│   │   │   └── ShelfPage.jsx
│   │   ├── styles/
│   │   │   ├── book.css
│   │   │   ├── components.css
│   │   │   ├── global.css
│   │   │   ├── modal.css
│   │   │   └── shelf.css
│   │   ├── App.jsx             # React Router config
│   │   └── main.jsx            # Frontend entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── .gitignore
```

---

## 5. Design Decisions

- **Warm Aged Color Palette**: Used off-white cream backgrounds (`#F5EFE0`) and warm white surfaces (`#FAF6EE`) to mimic aged paper, walnut-brown ink (`#2C1F0E`) for text, and deep mahogany (`#7B3F2D`) for select warning details.
- **Theme Consistency**: Completely removed standard checkbox inputs, buttons, and alert modules. Replaced them with context bookmarks, stamp seals, wooden planks, and cardboard card structures to lock in the home library tone.
- **Sidebar & Shelves Contrast**: The sidebar background uses a rich mahogany wood gradient with warm gold leaf overlays. The main content shelves use horizontal wooden bars in `--shelf-wood` to give the spines physical placement on the screen.
- **Physical Details**: Book spines lack left-edge border radii to simulate flush book spines. Right-aligned pages utilize a faint blue repeating gradient with a soft red margin line to accurately match standard writing notebook paper.

---

## 6. Assignment Requirements Check

| Requirement | Implementation Details | Status |
|-------------|------------------------|--------|
| **Multi-page Router** | Implemented using real page navigation in `react-router-dom` (`/` vs `/book?id=`) | ✅ Passed |
| **Spine & Card View** | Fully functional default spine shelf layout alongside index card toggle | ✅ Passed |
| **Complete CRUD** | Backend routes for create, get, put, patch, delete are bound to frontend actions | ✅ Passed |
| **Flat File DB** | Persisted safely using synchronous Node filesystem reading and writing helpers | ✅ Passed |
| **Single Todo Route** | Receives query parameter `?id=` and fetches correctly or renders custom stamp 404 | ✅ Passed |
| **Animations** | Modal transitions, completing spines, and stamp checklist items conform to CSS sheets | ✅ Passed |
| **CORS Configured** | Configured in backend for `http://localhost:3000` | ✅ Passed |
| **Documentation** | Provided in repository markdown files (`/documentation`) | ✅ Passed |

---

## 7. Installation

### 1. Run the Backend Server
```bash
cd backend
npm install
npm run dev
```
Starts on `http://localhost:3001`. Flat file database auto-creates in `backend/data/todos.json`.

### 2. Run the Frontend Development Server
```bash
cd frontend
npm install
npm run dev
```
Starts on `http://localhost:3000`.

---

## 8. API Endpoints

All base requests point to `http://localhost:3001/api`.

| Method | Endpoint | Request Body | Description |
|--------|----------|--------------|-------------|
| **GET** | `/todos` | None | Lists all todos, supports `?genre=`, `?status=`, `?q=` |
| **GET** | `/todos/:id` | None | Returns a single todo detail card |
| **POST** | `/todos` | `{ title, genres, priority, dueDate, notes, tags }` | Adds a new book to the library |
| **PUT** | `/todos/:id` | Full book schema | Replaces full details for a book |
| **PATCH** | `/todos/:id` | Partial book updates | Updates fields such as notes, title, or status |
| **DELETE**| `/todos/:id` | None | Removes book from shelves |

---

## 9. Future Scope

- **Custom Genres**: Allow readers to add their own custom genres with user-selected custom spine colors.
- **Reading Progress Meter**: A visual page-flip tracker or progress bar inside currently-reading book cards to measure completion.
- **Import/Export Library**: Export library card list as local CSV or import standard lists.
- **Cozy Soundscape**: Optional background soundboards (crackling fireplace, falling rain, turning pages) for enhanced focus.

---

## 10. Author

Created by Taufik.
