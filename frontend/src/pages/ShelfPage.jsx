import { useState, useEffect, useCallback } from 'react';
import GenreSidebar from '../components/GenreSidebar';
import Toolbar from '../components/Toolbar';
import BookSpine from '../components/BookSpine';
import BookCard from '../components/BookCard';
import AddBookModal from '../components/AddBookModal';
import { fetchTodos, createTodo, patchTodo, deleteTodo } from '../api/todosApi';

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };

function sortTodos(todos, sortBy) {
  return [...todos].sort((a, b) => {
    switch (sortBy) {
      case 'title':
        return a.title.localeCompare(b.title);
      case 'dueDate':
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      case 'priority':
        return (PRIORITY_ORDER[a.priority] || 1) - (PRIORITY_ORDER[b.priority] || 1);
      case 'createdAt':
      default:
        return new Date(b.createdAt) - new Date(a.createdAt);
    }
  });
}

function EmptyShelf() {
  return (
    <div className="empty-state" id="empty-state">
      <svg className="empty-shelf-svg" width="200" height="100" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {/* Back panel */}
        <rect x="10" y="5" width="180" height="90" rx="2" fill="#FAF6EE" stroke="#A0683A" strokeWidth="1.5" />
        {/* Shelf planks */}
        <rect x="10" y="30" width="180" height="4" fill="#A0683A" />
        <rect x="10" y="58" width="180" height="4" fill="#A0683A" />
        <rect x="10" y="86" width="180" height="4" fill="#A0683A" />
        {/* Side panels */}
        <rect x="10" y="5" width="3" height="90" fill="#A0683A" opacity="0.5" />
        <rect x="187" y="5" width="3" height="90" fill="#A0683A" opacity="0.5" />
      </svg>
      <h2 className="empty-state-title">Your shelf is empty</h2>
      <p className="empty-state-text">Every great reader starts here. Add your first book to begin.</p>
    </div>
  );
}

function NoResults() {
  return (
    <div className="empty-state">
      <svg className="empty-shelf-svg" width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="35" cy="35" r="20" stroke="#A0683A" strokeWidth="2" fill="none" />
        <line x1="50" y1="50" x2="68" y2="68" stroke="#A0683A" strokeWidth="3" strokeLinecap="round" />
        {/* Empty shelf inside */}
        <rect x="22" y="30" width="26" height="3" fill="#A0683A" opacity="0.3" />
        <rect x="22" y="38" width="26" height="3" fill="#A0683A" opacity="0.3" />
      </svg>
      <h2 className="empty-state-title">No books found</h2>
      <p className="empty-state-text">No books match your search. Try a different query.</p>
    </div>
  );
}

export default function ShelfPage() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeGenre, setActiveGenre] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [viewMode, setViewMode] = useState('spine');
  const [modalOpen, setModalOpen] = useState(false);
  const [newBookId, setNewBookId] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const loadTodos = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchTodos();
      setTodos(data);
    } catch (err) {
      setError(err.message);
      showToast('Failed to load books');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Filter and sort
  let filtered = todos;
  if (activeGenre) {
    filtered = filtered.filter(t => {
      if (Array.isArray(t.genres)) return t.genres.includes(activeGenre);
      return t.genre === activeGenre;
    });
  }
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(t =>
      t.title.toLowerCase().includes(q) ||
      (t.tags && t.tags.some(tag => tag.toLowerCase().includes(q)))
    );
  }
  const sorted = sortTodos(filtered, sortBy);

  // Group by status
  const groups = {
    reading: sorted.filter(t => t.status === 'reading'),
    'to-read': sorted.filter(t => t.status === 'to-read'),
    finished: sorted.filter(t => t.status === 'finished'),
  };

  const handleAddBook = async (data) => {
    const created = await createTodo(data);
    setNewBookId(created.id);
    setTimeout(() => setNewBookId(null), 500);
    await loadTodos();
    showToast(`"${created.title}" added to your shelf`);
  };

  const handleContextAction = async (id, action) => {
    try {
      if (action === 'finish') {
        await patchTodo(id, { status: 'finished' });
      } else if (action === 'reading') {
        await patchTodo(id, { status: 'reading' });
      } else if (action === 'unfinish') {
        await patchTodo(id, { status: 'to-read' });
      } else if (action === 'delete') {
        await deleteTodo(id);
      }
      await loadTodos();
    } catch (err) {
      showToast('Action failed: ' + err.message);
    }
  };

  const handleToggleComplete = async (id, isCurrentlyFinished) => {
    try {
      await patchTodo(id, { status: isCurrentlyFinished ? 'to-read' : 'finished' });
      await loadTodos();
    } catch (err) {
      showToast('Failed to update status');
    }
  };

  const renderSpineView = () => {
    const sections = [
      { key: 'reading', label: 'Currently Reading', items: groups.reading },
      { key: 'to-read', label: 'To Read', items: groups['to-read'] },
      { key: 'finished', label: 'Finished Reading', items: groups.finished },
    ];

    return sections.map(section => {
      // Hide finished reading if it has no items.
      // But for currently reading and to-read, keep them visible so shelves always look like a library.
      if (section.items.length === 0 && section.key === 'finished') return null;

      return (
        <div className="shelf-section" key={section.key} id={`section-${section.key}`}>
          <h2 className="shelf-section-heading">
            {section.label}
            <span className="shelf-section-count">({section.items.length})</span>
          </h2>
          <div className="shelf-row">
            {section.items.map(todo => (
              <BookSpine
                key={todo.id}
                todo={todo}
                onContextAction={handleContextAction}
                isNew={todo.id === newBookId}
              />
            ))}
            {section.key === 'reading' && (
              <button
                className="book-spine-placeholder"
                onClick={() => setModalOpen(true)}
                title="Start reading a new book"
                aria-label="Add book to currently reading"
              >
                +
              </button>
            )}
          </div>
          <div className="shelf-plank" />
        </div>
      );
    });
  };

  const renderCardView = () => {
    const sections = [
      { key: 'reading', label: 'Currently Reading', items: groups.reading },
      { key: 'to-read', label: 'To Read', items: groups['to-read'] },
      { key: 'finished', label: 'Finished Reading', items: groups.finished },
    ];

    return sections.map(section => {
      if (section.items.length === 0) return null;
      return (
        <div className="shelf-section" key={section.key}>
          <h2 className="shelf-section-heading">
            {section.label}
            <span className="shelf-section-count">({section.items.length})</span>
          </h2>
          <div className="card-list">
            {section.items.map(todo => (
              <BookCard
                key={todo.id}
                todo={todo}
                onToggleComplete={handleToggleComplete}
              />
            ))}
          </div>
        </div>
      );
    });
  };

  if (loading) {
    return (
      <div className="shelf-page">
        <GenreSidebar todos={[]} activeGenre={null} onGenreChange={() => {}} />
        <main className="shelf-main">
          <div className="loading-container">
            <div className="loading-spinner" />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="shelf-page" id="shelf-page">
      <GenreSidebar
        todos={todos}
        activeGenre={activeGenre}
        onGenreChange={setActiveGenre}
      />

      <main className="shelf-main">
        <h1 className="shelf-heading">The Shelf</h1>

        <Toolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          viewMode={viewMode}
          onViewChange={setViewMode}
          onAddClick={() => setModalOpen(true)}
        />

        {todos.length === 0 ? (
          <EmptyShelf />
        ) : sorted.length === 0 ? (
          <NoResults />
        ) : (
          viewMode === 'spine' ? renderSpineView() : renderCardView()
        )}
      </main>

      {modalOpen && (
        <AddBookModal
          onClose={() => setModalOpen(false)}
          onSubmit={handleAddBook}
        />
      )}

      {/* Toast */}
      {toastMessage && (
        <div className="toast-container">
          <div className="toast">{toastMessage}</div>
        </div>
      )}
    </div>
  );
}
