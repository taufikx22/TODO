const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { readTodos, writeTodos } = require('../utils/fileStore');

const router = express.Router();

const VALID_GENRES = ['Fiction', 'Non-Fiction', 'Mystery', 'Self-Help', 'Science', 'History', 'Uncategorized'];
const VALID_PRIORITIES = ['low', 'medium', 'high'];
const VALID_STATUSES = ['to-read', 'reading', 'finished'];

router.get('/', (req, res) => {
  try {
    let todos = readTodos();
    const { genre, status, q } = req.query;

    if (genre) {
      todos = todos.filter(t => {
        if (Array.isArray(t.genres)) return t.genres.includes(genre);
        return t.genre === genre;
      });
    }
    if (status) {
      todos = todos.filter(t => t.status === status);
    }
    if (q) {
      const query = q.toLowerCase();
      todos = todos.filter(t =>
        t.title.toLowerCase().includes(query) ||
        (t.tags && t.tags.some(tag => tag.toLowerCase().includes(query)))
      );
    }

    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: 'Failed to read todos' });
  }
});

router.get('/:id', (req, res) => {
  try {
    const todos = readTodos();
    const todo = todos.find(t => t.id === req.params.id);
    if (!todo) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: 'Failed to read todo' });
  }
});

router.post('/', (req, res) => {
  try {
    const { title, genres, genre, priority, dueDate, tags, notes } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Title is required' });
    }

    let resolvedGenres = ['Uncategorized'];
    if (Array.isArray(genres) && genres.length > 0) {
      resolvedGenres = genres.filter(g => VALID_GENRES.includes(g));
      if (resolvedGenres.length === 0) resolvedGenres = ['Uncategorized'];
    } else if (genre && VALID_GENRES.includes(genre)) {
      resolvedGenres = [genre];
    }

    const now = new Date().toISOString();
    const todo = {
      id: uuidv4(),
      title: title.trim(),
      genres: resolvedGenres,
      priority: VALID_PRIORITIES.includes(priority) ? priority : 'medium',
      status: 'to-read',
      dueDate: dueDate || null,
      tags: Array.isArray(tags) ? tags.map(t => t.trim()).filter(Boolean) : [],
      notes: notes || '',
      createdAt: now,
      updatedAt: now,
      completedAt: null,
    };

    const todos = readTodos();
    todos.push(todo);
    writeTodos(todos);

    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create todo' });
  }
});

router.put('/:id', (req, res) => {
  try {
    const todos = readTodos();
    const index = todos.findIndex(t => t.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const existing = todos[index];
    const { title, genres, genre, priority, status, dueDate, tags, notes } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Title is required' });
    }

    let resolvedGenres = existing.genres || (existing.genre ? [existing.genre] : ['Uncategorized']);
    if (Array.isArray(genres) && genres.length > 0) {
      resolvedGenres = genres.filter(g => VALID_GENRES.includes(g));
      if (resolvedGenres.length === 0) resolvedGenres = existing.genres || ['Uncategorized'];
    } else if (genre && VALID_GENRES.includes(genre)) {
      resolvedGenres = [genre];
    }

    const now = new Date().toISOString();
    const wasFinished = existing.status === 'finished';
    const isNowFinished = status === 'finished';

    todos[index] = {
      ...existing,
      title: title.trim(),
      genres: resolvedGenres,
      priority: VALID_PRIORITIES.includes(priority) ? priority : existing.priority,
      status: VALID_STATUSES.includes(status) ? status : existing.status,
      dueDate: dueDate !== undefined ? dueDate : existing.dueDate,
      tags: Array.isArray(tags) ? tags.map(t => t.trim()).filter(Boolean) : existing.tags,
      notes: notes !== undefined ? notes : existing.notes,
      updatedAt: now,
      completedAt: isNowFinished && !wasFinished ? now : (isNowFinished ? existing.completedAt : null),
    };

    writeTodos(todos);
    res.json(todos[index]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
});

router.patch('/:id', (req, res) => {
  try {
    const todos = readTodos();
    const index = todos.findIndex(t => t.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const existing = todos[index];
    const updates = req.body;
    const now = new Date().toISOString();

    if (updates.title !== undefined && !updates.title.trim()) {
      return res.status(400).json({ error: 'Title cannot be empty' });
    }
    if (updates.genres !== undefined && Array.isArray(updates.genres)) {
      const valid = updates.genres.filter(g => VALID_GENRES.includes(g));
      if (valid.length === 0) {
        return res.status(400).json({ error: 'At least one valid genre is required' });
      }
    }
    if (updates.priority !== undefined && !VALID_PRIORITIES.includes(updates.priority)) {
      return res.status(400).json({ error: 'Invalid priority' });
    }
    if (updates.status !== undefined && !VALID_STATUSES.includes(updates.status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const wasFinished = existing.status === 'finished';
    const isNowFinished = updates.status === 'finished';

    const updated = { ...existing };
    if (updates.title !== undefined) updated.title = updates.title.trim();
    if (updates.genres !== undefined) {
      updated.genres = updates.genres.filter(g => VALID_GENRES.includes(g));
    } else if (updates.genre !== undefined && VALID_GENRES.includes(updates.genre)) {
      updated.genres = [updates.genre];
    }
    if (updates.priority !== undefined) updated.priority = updates.priority;
    if (updates.status !== undefined) updated.status = updates.status;
    if (updates.dueDate !== undefined) updated.dueDate = updates.dueDate;
    if (updates.tags !== undefined) updated.tags = Array.isArray(updates.tags) ? updates.tags.map(t => t.trim()).filter(Boolean) : existing.tags;
    if (updates.notes !== undefined) updated.notes = updates.notes;
    updated.updatedAt = now;

    if (isNowFinished && !wasFinished) {
      updated.completedAt = now;
    } else if (updates.status !== undefined && !isNowFinished) {
      updated.completedAt = null;
    }

    todos[index] = updated;
    writeTodos(todos);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const todos = readTodos();
    const index = todos.findIndex(t => t.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const deleted = todos.splice(index, 1)[0];
    writeTodos(todos);
    res.json(deleted);
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete todo' });
  }
});

module.exports = router;
