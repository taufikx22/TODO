import { useNavigate } from 'react-router-dom';

const GENRES = [
  { name: 'Fiction',        color: '#5C7A6B' },
  { name: 'Non-Fiction',    color: '#6B7FA3' },
  { name: 'Mystery',        color: '#4A3F5C' },
  { name: 'Self-Help',      color: '#A0683A' },
  { name: 'Science',        color: '#3D6B74' },
  { name: 'History',        color: '#7A5C3A' },
  { name: 'Uncategorized',  color: '#8C8070' },
];

function ReadingLampSVG() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Warm glow */}
      <defs>
        <radialGradient id="lampGlow" cx="32" cy="28" r="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#C9A84C" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="28" r="24" fill="url(#lampGlow)" />
      {/* Lamp base */}
      <rect x="28" y="50" width="8" height="6" rx="1" fill="#A0683A" />
      <rect x="24" y="55" width="16" height="3" rx="1.5" fill="#A0683A" />
      {/* Lamp arm */}
      <path d="M32 50 L32 38 Q32 34 28 32" stroke="#7B3F2D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Lamp shade */}
      <path d="M18 32 Q23 20 38 22 L36 32 Z" fill="#C9A84C" opacity="0.85" />
      {/* Bulb */}
      <circle cx="27" cy="30" r="3" fill="#FAF6EE" opacity="0.9" />
      <circle cx="27" cy="30" r="2" fill="#C9A84C" opacity="0.5" />
    </svg>
  );
}

export default function GenreSidebar({ todos, activeGenre, onGenreChange, onNavigateToBook }) {
  const navigate = useNavigate();

  const genreCounts = {};
  GENRES.forEach(g => { genreCounts[g.name] = 0; });
  todos.forEach(t => {
    if (Array.isArray(t.genres)) {
      t.genres.forEach(g => {
        if (genreCounts[g] !== undefined) {
          genreCounts[g]++;
        }
      });
    } else if (t.genre && genreCounts[t.genre] !== undefined) {
      // Fallback for legacy database format
      genreCounts[t.genre]++;
    }
  });

  const currentlyReading = todos.filter(t => t.status === 'reading');

  return (
    <aside className="sidebar" id="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-lamp">
          <ReadingLampSVG />
        </div>
        <h1 className="sidebar-title">The Stack</h1>
        <p className="sidebar-subtitle">Personal Library</p>
      </div>

      <nav className="genre-filter-list" aria-label="Filter by genre">
        <p className="genre-filter-heading">Genres</p>

        <button
          className={`genre-filter-item ${activeGenre === null ? 'active' : ''}`}
          onClick={() => onGenreChange(null)}
          id="filter-all"
        >
          <span className="genre-filter-dot" style={{ background: '#C9A84C' }} />
          <span className="genre-filter-label">All Books</span>
          <span className="genre-filter-count">{todos.length}</span>
        </button>

        {GENRES.map(genre => (
          <button
            key={genre.name}
            className={`genre-filter-item ${activeGenre === genre.name ? 'active' : ''}`}
            onClick={() => onGenreChange(genre.name)}
            id={`filter-${genre.name.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <span className="genre-filter-dot" style={{ background: genre.color }} />
            <span className="genre-filter-label">{genre.name}</span>
            <span className="genre-filter-count">{genreCounts[genre.name] || 0}</span>
          </button>
        ))}
      </nav>

      <div className="currently-reading">
        <p className="currently-reading-heading">Currently Reading</p>
        <div className="currently-reading-list" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {currentlyReading.length > 0 ? (
            currentlyReading.map(book => (
              <div
                key={book.id}
                className="currently-reading-card"
                onClick={() => navigate(`/book?id=${book.id}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/book?id=${book.id}`); }}
              >
                <p className="currently-reading-title">{book.title}</p>
                <p className="currently-reading-genre">
                  {Array.isArray(book.genres) ? book.genres.join(', ') : book.genre}
                </p>
              </div>
            ))
          ) : (
            <p className="currently-reading-empty">No book in progress</p>
          )}
        </div>
      </div>
    </aside>
  );
}

export { GENRES };
