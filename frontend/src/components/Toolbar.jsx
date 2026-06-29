export default function Toolbar({
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewChange,
  onAddClick,
}) {
  return (
    <div className="toolbar" id="toolbar">
      <input
        type="text"
        className="toolbar-search"
        placeholder="Search the card catalogue..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        id="search-input"
        aria-label="Search books"
      />

      <select
        className="toolbar-select"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        id="sort-select"
        aria-label="Sort books"
      >
        <option value="createdAt">Date Added</option>
        <option value="dueDate">Due Date</option>
        <option value="title">Title (A–Z)</option>
        <option value="priority">Priority</option>
      </select>

      <div className="toolbar-view-toggle" role="radiogroup" aria-label="View mode">
        <button
          className={`toolbar-view-btn ${viewMode === 'spine' ? 'active' : ''}`}
          onClick={() => onViewChange('spine')}
          aria-checked={viewMode === 'spine'}
          role="radio"
          id="view-spine-btn"
          title="Spine View"
        >
          {/* Spine icon */}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <rect x="1" y="2" width="3" height="12" rx="0.5" />
            <rect x="5.5" y="3" width="3" height="11" rx="0.5" />
            <rect x="10" y="1" width="3" height="13" rx="0.5" />
          </svg>
        </button>
        <button
          className={`toolbar-view-btn ${viewMode === 'card' ? 'active' : ''}`}
          onClick={() => onViewChange('card')}
          aria-checked={viewMode === 'card'}
          role="radio"
          id="view-card-btn"
          title="Card View"
        >
          {/* Card/grid icon */}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <rect x="1" y="1" width="6" height="6" rx="1" />
            <rect x="9" y="1" width="6" height="6" rx="1" />
            <rect x="1" y="9" width="6" height="6" rx="1" />
            <rect x="9" y="9" width="6" height="6" rx="1" />
          </svg>
        </button>
      </div>

      <button
        className="toolbar-add-btn"
        onClick={onAddClick}
        id="add-book-btn"
      >
        + Add a Book
      </button>
    </div>
  );
}
