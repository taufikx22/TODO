export default function NotFoundPage() {
  return (
    <div className="withdrawn-page" id="not-found-page">
      <div className="withdrawn-card">
        <span className="withdrawn-stamp">WITHDRAWN</span>
        <h1 className="withdrawn-title">Page Not Found</h1>
        <p className="withdrawn-text">
          This section of the library does not exist. Perhaps you took a wrong turn?
        </p>
        <a href="/" className="withdrawn-link">Return to The Shelf</a>
      </div>
    </div>
  );
}
