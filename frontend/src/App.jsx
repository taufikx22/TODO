import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ShelfPage from './pages/ShelfPage';
import BookPage from './pages/BookPage';
import NotFoundPage from './pages/NotFoundPage';
import './styles/global.css';
import './styles/components.css';
import './styles/shelf.css';
import './styles/book.css';
import './styles/modal.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ShelfPage />} />
        <Route path="/book" element={<BookPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
