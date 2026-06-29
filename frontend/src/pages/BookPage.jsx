import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import OpenBookSpread from '../components/OpenBookSpread';
import ActionBar from '../components/ActionBar';
import AddBookModal from '../components/AddBookModal';
import { fetchTodo, patchTodo, updateTodo, deleteTodo as apiDeleteTodo } from '../api/todosApi';

export default function BookPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const id = searchParams.get('id');

  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);

  useEffect(() => {
    if (!id) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    const load = async () => {
      try {
        const data = await fetchTodo(id);
        if (!data) {
          setNotFound(true);
        } else {
          setTodo(data);
        }
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSaveNotes = async (notes) => {
    try {
      const updated = await patchTodo(id, { notes });
      setTodo(updated);
    } catch {
      showToast('Failed to save notes');
    }
  };

  const handleSaveTitle = async (title) => {
    try {
      const updated = await patchTodo(id, { title });
      setTodo(updated);
    } catch {
      showToast('Failed to save title');
    }
  };

  const handleSaveDetails = async (data) => {
    try {
      const updated = await updateTodo(id, {
        ...todo,
        ...data,
      });
      setTodo(updated);
      showToast('Book details updated');
    } catch (err) {
      showToast('Failed to update details: ' + err.message);
    }
  };

  const handleStatusChange = async (status) => {
    try {
      const updated = await patchTodo(id, { status });
      setTodo(updated);
    } catch {
      showToast('Failed to change status');
    }
  };

  const handleDelete = async () => {
    try {
      await apiDeleteTodo(id);
      navigate('/');
    } catch {
      showToast('Failed to delete book');
    }
  };

  if (loading) {
    return (
      <div className="book-page">
        <div className="loading-container">
          <div className="loading-spinner" />
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="withdrawn-page" id="withdrawn-page">
        <div className="withdrawn-card">
          <span className="withdrawn-stamp">WITHDRAWN</span>
          <h1 className="withdrawn-title">Book Not Found</h1>
          <p className="withdrawn-text">
            This book has been removed from the library or never existed.
          </p>
          <a href="/" className="withdrawn-link">Return to The Shelf</a>
        </div>
      </div>
    );
  }

  return (
    <div className="book-page" id="book-page">
      <OpenBookSpread
        todo={todo}
        onSaveNotes={handleSaveNotes}
        onSaveTitle={handleSaveTitle}
      />

      <ActionBar
        todo={todo}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
        onEdit={() => setEditModalOpen(true)}
      />

      {editModalOpen && (
        <AddBookModal
          todo={todo}
          onClose={() => setEditModalOpen(false)}
          onSubmit={handleSaveDetails}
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
