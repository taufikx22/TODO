import { useState, useRef, useEffect } from 'react';
import StatusBadge from './StatusBadge';

const GENRE_COLORS = {
  'Fiction':       '#5C7A6B',
  'Non-Fiction':   '#6B7FA3',
  'Mystery':       '#4A3F5C',
  'Self-Help':     '#A0683A',
  'Science':       '#3D6B74',
  'History':       '#7A5C3A',
  'Uncategorized': '#8C8070',
};

function isOverdue(todo) {
  if (!todo.dueDate || todo.status === 'finished') return false;
  return new Date(todo.dueDate) < new Date();
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function PriorityIndicator({ priority }) {
  const levels = priority === 'high' ? 3 : priority === 'medium' ? 2 : 1;
  return (
    <span className="priority-indicator" title={`Priority: ${priority}`}>
      <span className={`priority-bar bar-1 ${levels >= 1 ? '' : 'inactive'}`} />
      <span className={`priority-bar bar-2 ${levels >= 2 ? '' : 'inactive'}`} />
      <span className={`priority-bar bar-3 ${levels >= 3 ? '' : 'inactive'}`} />
    </span>
  );
}

function OrnamentSVG() {
  return (
    <svg width="120" height="20" viewBox="0 0 120 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="0" y1="10" x2="45" y2="10" stroke="#A0683A" strokeWidth="1" opacity="0.4" />
      {/* Left leaf */}
      <path d="M48 10 Q52 4 56 10 Q52 16 48 10Z" fill="#5C7A6B" opacity="0.4" />
      {/* Center dot */}
      <circle cx="60" cy="10" r="2" fill="#C9A84C" opacity="0.6" />
      {/* Right leaf */}
      <path d="M64 10 Q68 4 72 10 Q68 16 64 10Z" fill="#5C7A6B" opacity="0.4" />
      <line x1="75" y1="10" x2="120" y2="10" stroke="#A0683A" strokeWidth="1" opacity="0.4" />
    </svg>
  );
}

export default function OpenBookSpread({ todo, onSaveNotes, onSaveTitle }) {
  const [editingNotes, setEditingNotes] = useState(false);
  const [notesValue, setNotesValue] = useState(todo.notes || '');
  const [showSaved, setShowSaved] = useState(false);
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleValue, setTitleValue] = useState(todo.title);
  const [statusAnimating, setStatusAnimating] = useState(false);
  const textareaRef = useRef(null);
  const titleInputRef = useRef(null);

  const genreColor = GENRE_COLORS[todo.genre] || GENRE_COLORS['Uncategorized'];
  const overdue = isOverdue(todo);

  // Keep local state in sync when todo changes externally
  useEffect(() => {
    setNotesValue(todo.notes || '');
  }, [todo.notes]);

  useEffect(() => {
    setTitleValue(todo.title);
  }, [todo.title]);

  useEffect(() => {
    setStatusAnimating(true);
    const timer = setTimeout(() => setStatusAnimating(false), 300);
    return () => clearTimeout(timer);
  }, [todo.status]);

  const handleSaveNotes = async () => {
    await onSaveNotes(notesValue);
    setEditingNotes(false);
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 1500);
  };

  const handleNotesBlur = () => {
    if (notesValue !== todo.notes) {
      handleSaveNotes();
    } else {
      setEditingNotes(false);
    }
  };

  const handleTitleDoubleClick = () => {
    setEditingTitle(true);
    setTimeout(() => titleInputRef.current?.focus(), 0);
  };

  const handleTitleSave = async () => {
    const trimmed = titleValue.trim();
    if (trimmed && trimmed !== todo.title) {
      await onSaveTitle(trimmed);
    } else {
      setTitleValue(todo.title);
    }
    setEditingTitle(false);
  };

  const handleTitleKeyDown = (e) => {
    if (e.key === 'Enter') handleTitleSave();
    if (e.key === 'Escape') {
      setTitleValue(todo.title);
      setEditingTitle(false);
    }
  };

  return (
    <div className="open-book" id="open-book">
      {/* Left Page — Details */}
      <div className="book-left-page">
        {editingTitle ? (
          <input
            ref={titleInputRef}
            type="text"
            className="book-title-editing"
            value={titleValue}
            onChange={(e) => setTitleValue(e.target.value)}
            onBlur={handleTitleSave}
            onKeyDown={handleTitleKeyDown}
          />
        ) : (
          <h1
            className="book-title"
            onDoubleClick={handleTitleDoubleClick}
            title="Double-click to edit"
          >
            {todo.title}
          </h1>
        )}

        <div className="book-ornament">
          <span className="book-ornament-line" />
          <OrnamentSVG />
          <span className="book-ornament-line" />
        </div>

        <div className="book-details">
          <div className="book-detail-row" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
            {Array.isArray(todo.genres) ? (
              todo.genres.map(g => (
                <span key={g} className="genre-tag">
                  <span className="genre-dot" style={{ background: GENRE_COLORS[g] || GENRE_COLORS['Uncategorized'] }} />
                  {g}
                </span>
              ))
            ) : (
              <span className="genre-tag">
                <span className="genre-dot" style={{ background: genreColor }} />
                {todo.genre}
              </span>
            )}
            <PriorityIndicator priority={todo.priority} />
          </div>

          {todo.dueDate && (
            <div className={`book-detail-row ${overdue ? 'overdue' : ''}`}>
              {overdue && (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                  <circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="7" y1="4" x2="7" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="7" cy="10" r="0.8" fill="currentColor" />
                </svg>
              )}
              Return by: {formatDate(todo.dueDate)}
            </div>
          )}

          {todo.tags && todo.tags.length > 0 && (
            <div className="book-tags">
              {todo.tags.map((tag, i) => (
                <span key={i} className="bookmark-tag">{tag}</span>
              ))}
            </div>
          )}

          <p className="book-date-added">
            Added to shelf: {formatDate(todo.createdAt)}
          </p>

          <div className="book-status-badge">
            <StatusBadge status={todo.status} animate={statusAnimating} />
          </div>
        </div>
      </div>

      {/* Right Page — Marginalia */}
      <div className="book-right-page">
        <h2 className="marginalia-heading">Marginalia</h2>

        <div
          className="marginalia-content"
          onClick={() => {
            if (!editingNotes) {
              setEditingNotes(true);
              setTimeout(() => textareaRef.current?.focus(), 0);
            }
          }}
        >
          {editingNotes ? (
            <textarea
              ref={textareaRef}
              className="marginalia-textarea"
              value={notesValue}
              onChange={(e) => setNotesValue(e.target.value)}
              onBlur={handleNotesBlur}
              placeholder="Write your notes here..."
            />
          ) : (
            notesValue ? (
              <p className="marginalia-text">{notesValue}</p>
            ) : (
              <p className="marginalia-placeholder">
                No notes yet. Click to add marginalia.
              </p>
            )
          )}
        </div>

        {editingNotes && (
          <div className="marginalia-actions">
            <button
              className="save-notes-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleSaveNotes();
              }}
              id="save-notes-btn"
            >
              Save Notes
            </button>
            {showSaved && <span className="save-check">✓ Saved</span>}
          </div>
        )}

        {!editingNotes && showSaved && (
          <div className="marginalia-actions">
            <span className="save-check">✓ Saved</span>
          </div>
        )}
      </div>
    </div>
  );
}
