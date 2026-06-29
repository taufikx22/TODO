import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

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

export default function BookSpine({ todo, onContextAction, isNew }) {
  const navigate = useNavigate();
  const [contextMenu, setContextMenu] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const primaryGenre = Array.isArray(todo.genres) && todo.genres.length > 0
    ? todo.genres[0]
    : (todo.genre || 'Uncategorized');

  const bgColor = GENRE_COLORS[primaryGenre] || GENRE_COLORS['Uncategorized'];
  const overdue = isOverdue(todo);
  const isFinished = todo.status === 'finished';
  const isReading = todo.status === 'reading';

  // Text color: Self-Help uses gold on its own wood color
  const textColor = primaryGenre === 'Self-Help' ? '#C9A84C' : 'rgba(255,255,255,0.92)';

  const handleContextMenu = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const handleAction = (action) => {
    setContextMenu(null);
    if (action === 'delete') {
      setConfirmDelete(true);
      return;
    }
    onContextAction(todo.id, action);
  };

  const handleConfirmDelete = (yes) => {
    setConfirmDelete(false);
    if (yes) {
      onContextAction(todo.id, 'delete');
    }
  };

  const classNames = [
    'book-spine',
    isFinished ? 'finished' : '',
    overdue ? 'overdue' : '',
    isNew ? 'entering' : '',
  ].filter(Boolean).join(' ');

  return (
    <>
      <div
        className={classNames}
        style={{ backgroundColor: bgColor }}
        onClick={() => navigate(`/book?id=${todo.id}`)}
        onContextMenu={handleContextMenu}
        title={todo.title}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/book?id=${todo.id}`); }}
        id={`spine-${todo.id}`}
      >
        <div className="book-spine-shadow" />
        <div className="book-spine-gold-line" />
        <span className="book-spine-title" style={{ color: textColor }}>
          {todo.title}
        </span>
        {isFinished && <div className="book-spine-gold-top" />}
        {isReading && <div className="book-spine-ribbon" />}
      </div>

      {/* Context Menu */}
      {contextMenu && (
        <>
          <div className="context-menu-overlay" onClick={() => setContextMenu(null)} />
          <div
            className="context-menu"
            style={{ top: contextMenu.y, left: contextMenu.x }}
          >
            {todo.status !== 'finished' && (
              <button className="context-menu-item" onClick={() => handleAction('finish')}>
                Mark as Finished
              </button>
            )}
            {todo.status !== 'reading' && todo.status !== 'finished' && (
              <button className="context-menu-item" onClick={() => handleAction('reading')}>
                Start Reading
              </button>
            )}
            {todo.status === 'finished' && (
              <button className="context-menu-item" onClick={() => handleAction('unfinish')}>
                Move to Shelf
              </button>
            )}
            <div className="context-menu-divider" />
            <button className="context-menu-item danger" onClick={() => handleAction('delete')}>
              Remove from Shelf
            </button>
          </div>
        </>
      )}

      {/* Inline Delete Confirmation */}
      {confirmDelete && (
        <>
          <div className="context-menu-overlay" onClick={() => setConfirmDelete(false)} />
          <div
            className="context-menu"
            style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
          >
            <div style={{ padding: '12px 16px' }}>
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: 'var(--text-sm)', marginBottom: '8px' }}>
                Remove "{todo.title}" from your shelf?
              </p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="inline-confirm-btn yes" onClick={() => handleConfirmDelete(true)}>Yes, remove</button>
                <button className="inline-confirm-btn no" onClick={() => handleConfirmDelete(false)}>Keep</button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
