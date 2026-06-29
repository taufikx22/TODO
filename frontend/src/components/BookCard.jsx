import { useNavigate } from 'react-router-dom';

const GENRE_COLORS = {
  'Fiction':       '#5C7A6B',
  'Non-Fiction':   '#6B7FA3',
  'Mystery':       '#4A3F5C',
  'Self-Help':     '#A0683A',
  'Science':       '#3D6B74',
  'History':       '#7A5C3A',
  'Uncategorized': '#8C8070',
};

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

function isOverdue(todo) {
  if (!todo.dueDate || todo.status === 'finished') return false;
  return new Date(todo.dueDate) < new Date();
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function BookCard({ todo, onToggleComplete }) {
  const navigate = useNavigate();
  const genreColor = GENRE_COLORS[todo.genre] || GENRE_COLORS['Uncategorized'];
  const overdue = isOverdue(todo);
  const isFinished = todo.status === 'finished';

  return (
    <div
      className="book-card"
      onClick={() => navigate(`/book?id=${todo.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/book?id=${todo.id}`); }}
      id={`card-${todo.id}`}
    >
      <div className="book-card-header">
        <h3 className="book-card-title">{todo.title}</h3>
        <div
          className="stamp-checkbox"
          onClick={(e) => e.stopPropagation()}
        >
          <input
            type="checkbox"
            checked={isFinished}
            onChange={() => onToggleComplete(todo.id, isFinished)}
            aria-label={`Mark "${todo.title}" as ${isFinished ? 'unfinished' : 'finished'}`}
          />
          <span className="stamp-circle">
            <span className="stamp-text">Done</span>
          </span>
        </div>
      </div>

      <div className="book-card-meta">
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
        {todo.dueDate && (
          <span className={`book-card-due ${overdue ? 'overdue' : ''}`}>
            {overdue ? 'Overdue: ' : 'Due: '}
            {formatDate(todo.dueDate)}
          </span>
        )}
      </div>

      {todo.notes && (
        <p className="book-card-excerpt">{todo.notes}</p>
      )}
    </div>
  );
}
