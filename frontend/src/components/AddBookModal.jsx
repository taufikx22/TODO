import { useState } from 'react';

const GENRES = [
  'Fiction', 'Non-Fiction', 'Mystery', 'Self-Help', 'Science', 'History', 'Uncategorized',
];

export default function AddBookModal({ onClose, onSubmit, todo }) {
  const [title, setTitle] = useState(todo ? todo.title : '');
  const [genres, setGenres] = useState(
    todo
      ? todo.genres || (todo.genre ? [todo.genre] : ['Uncategorized'])
      : ['Uncategorized']
  );
  const [priority, setPriority] = useState(todo ? todo.priority : 'medium');
  const [dueDate, setDueDate] = useState(
    todo && todo.dueDate ? todo.dueDate.split('T')[0] : ''
  );
  const [notes, setNotes] = useState(todo ? todo.notes : '');
  const [tagsInput, setTagsInput] = useState(
    todo && todo.tags ? todo.tags.join(', ') : ''
  );
  const [submitting, setSubmitting] = useState(false);

  const tags = tagsInput
    .split(',')
    .map(t => t.trim())
    .filter(Boolean);

  const handleGenreToggle = (g) => {
    setGenres((prev) => {
      // Toggle Uncategorized if other genres are chosen, or toggle others
      if (g === 'Uncategorized') {
        return ['Uncategorized'];
      }
      const filtered = prev.filter(x => x !== 'Uncategorized');
      if (filtered.includes(g)) {
        const next = filtered.filter(x => x !== g);
        return next.length === 0 ? ['Uncategorized'] : next;
      } else {
        return [...filtered, g];
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || submitting) return;
    setSubmitting(true);
    try {
      await onSubmit({
        title: title.trim(),
        genres,
        priority,
        dueDate: dueDate || null,
        notes,
        tags,
      });
      onClose();
    } catch {
      setSubmitting(false);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick} id="add-book-modal">
      <div className="modal-envelope" role="dialog" aria-label="Add a new book">
        <div className="modal-header">
          <h2 className="modal-title">{todo ? 'Edit Book Details' : 'Add a New Book'}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          {/* Title */}
          <div className="form-group">
            <label className="form-label" htmlFor="book-title">Book Title</label>
            <input
              type="text"
              id="book-title"
              className="form-input"
              placeholder="Enter the title of your book..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
              required
            />
          </div>

          {/* Genre */}
          <div className="form-group">
            <label className="form-label">Genres (Select multiple)</label>
            <div className="genres-checkbox-grid">
              {GENRES.map(g => (
                <label key={g} className="genre-checkbox-label">
                  <input
                    type="checkbox"
                    checked={genres.includes(g)}
                    onChange={() => handleGenreToggle(g)}
                  />
                  <span>{g}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Priority / Spine Thickness */}
          <div className="form-group">
            <span className="form-label">Spine Thickness</span>
            <div className="priority-radio-group">
              {[
                { value: 'low', label: 'Thin', cls: 'thin' },
                { value: 'medium', label: 'Medium', cls: 'medium' },
                { value: 'high', label: 'Thick', cls: 'thick' },
              ].map(opt => (
                <label key={opt.value} className="priority-radio">
                  <input
                    type="radio"
                    name="priority"
                    value={opt.value}
                    checked={priority === opt.value}
                    onChange={(e) => setPriority(e.target.value)}
                  />
                  <span className="priority-radio-visual">
                    <span className={`priority-spine-preview ${opt.cls}`} />
                    <span className="priority-radio-label">{opt.label}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Due Date */}
          <div className="form-group">
            <label className="form-label" htmlFor="book-due">Return By</label>
            <input
              type="date"
              id="book-due"
              className="form-input"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          {/* Notes */}
          <div className="form-group">
            <label className="form-label" htmlFor="book-notes">Marginalia</label>
            <textarea
              id="book-notes"
              className="form-textarea"
              placeholder="Jot down your thoughts..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
            />
          </div>

          {/* Tags */}
          <div className="form-group">
            <label className="form-label" htmlFor="book-tags">Tags</label>
            <input
              type="text"
              id="book-tags"
              className="form-input"
              placeholder="e.g. urgent, reference, inspiration"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
            />
            <p className="form-tags-hint">Separate with commas</p>
            {tags.length > 0 && (
              <div className="form-tags-preview">
                {tags.map((tag, i) => (
                  <span key={i} className="bookmark-tag">{tag}</span>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="modal-submit"
            disabled={!title.trim() || submitting}
            id="submit-book-btn"
          >
            {submitting ? 'Saving...' : todo ? 'Save Changes' : 'Add to Shelf'}
          </button>
        </form>
      </div>
    </div>
  );
}
