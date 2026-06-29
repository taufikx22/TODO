import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ActionBar({ todo, onStatusChange, onDelete, onEdit }) {
  const navigate = useNavigate();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const getNextStatus = () => {
    if (todo.status === 'to-read') return { status: 'reading', label: 'Start Reading' };
    if (todo.status === 'reading') return { status: 'finished', label: 'Mark as Finished' };
    return { status: 'to-read', label: 'Move to Shelf' };
  };

  const next = getNextStatus();

  const handleDelete = () => {
    if (confirmDelete) {
      onDelete();
    } else {
      setConfirmDelete(true);
    }
  };

  return (
    <div className="action-bar" id="action-bar">
      <div className="action-bar-buttons">
        <button
          className="action-bookmark-tab back"
          onClick={() => navigate('/')}
          id="back-btn"
        >
          ← Back to Shelf
        </button>

        <button
          className={`action-bookmark-tab status ${todo.status === 'finished' ? 'finished' : ''}`}
          onClick={() => onStatusChange(next.status)}
          id="status-toggle-btn"
        >
          {next.label}
        </button>

        <button
          className="action-bookmark-tab status"
          style={{ background: 'var(--shelf-wood)', color: 'var(--cream)' }}
          onClick={onEdit}
          id="edit-btn"
        >
          Edit Details
        </button>

        {confirmDelete ? (
          <div className="delete-confirm-inline">
            <span>Remove this book?</span>
            <button
              className="delete-confirm-yes"
              onClick={() => onDelete()}
              id="confirm-delete-btn"
            >
              Yes
            </button>
            <button
              className="delete-confirm-no"
              onClick={() => setConfirmDelete(false)}
            >
              No
            </button>
          </div>
        ) : (
          <button
            className="action-bookmark-tab delete"
            onClick={handleDelete}
            id="delete-btn"
          >
            Delete Book
          </button>
        )}
      </div>
    </div>
  );
}
