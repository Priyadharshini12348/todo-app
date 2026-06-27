import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  ArrowLeft, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Trash2, 
  Edit3, 
  Check, 
  X,
  AlertCircle 
} from 'lucide-react';

const API_URL = 'http://localhost:5000/todos';

function TodoDetails() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const todoId = searchParams.get('id');

  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Edit States
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  // Fetch Todo by ID
  const fetchTodoDetails = async () => {
    if (!todoId) {
      setError('Invalid Task ID.');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/${todoId}`);
      setTodo(response.data);
      setEditTitle(response.data.title);
      setEditDescription(response.data.description);
      setError(null);
    } catch (err) {
      console.error('Error fetching todo details:', err);
      if (err.response && err.response.status === 404) {
        setError('Task not found.');
      } else {
        setError('Could not connect to the backend server.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodoDetails();
  }, [todoId]);

  // Toggle completed status from details page
  const handleToggleComplete = async () => {
    try {
      const response = await axios.put(`${API_URL}/${todoId}`, {
        completed: !todo.completed
      });
      setTodo(response.data);
    } catch (err) {
      console.error('Error updating todo status:', err);
      alert('Failed to update task status.');
    }
  };

  // Delete todo from details page
  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await axios.delete(`${API_URL}/${todoId}`);
      navigate('/');
    } catch (err) {
      console.error('Error deleting todo:', err);
      alert('Failed to delete task.');
    }
  };

  // Save changes
  const handleSaveChanges = async (e) => {
    e.preventDefault();
    if (!editTitle.trim()) return;

    try {
      const response = await axios.put(`${API_URL}/${todoId}`, {
        title: editTitle.trim(),
        description: editDescription.trim()
      });
      setTodo(response.data);
      setIsEditing(false);
    } catch (err) {
      console.error('Error saving edits:', err);
      alert('Failed to save changes.');
    }
  };

  if (loading) {
    return (
      <div className="glass-panel">
        <div className="loading-spinner" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-panel" style={{ textAlign: 'center' }}>
        <div className="empty-state">
          <AlertCircle size={40} className="empty-icon" style={{ color: '#ef4444' }} />
          <p style={{ color: '#ef4444', fontWeight: '500' }}>{error}</p>
          <button onClick={() => navigate('/')} className="btn-secondary" style={{ marginTop: '1rem' }}>
            <ArrowLeft size={16} /> Back to List
          </button>
        </div>
      </div>
    );
  }

  const formattedDate = todo.createdAt 
    ? new Date(todo.createdAt).toLocaleString(undefined, { 
        dateStyle: 'medium', 
        timeStyle: 'short' 
      })
    : 'Unknown Date';

  return (
    <div className="glass-panel">
      
      {/* Detail Page Header */}
      <div className="detail-header">
        <button className="btn-secondary" onClick={() => navigate('/')} style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
          <ArrowLeft size={16} /> Back to List
        </button>

        <span className={`status-badge ${todo.completed ? 'completed' : 'pending'}`}>
          {todo.completed ? 'Completed' : 'Pending'}
        </span>
      </div>

      {isEditing ? (
        /* Edit Mode Form */
        <form onSubmit={handleSaveChanges} className="detail-content">
          <div className="form-group">
            <label className="form-label" htmlFor="edit-title">Task Title</label>
            <input 
              id="edit-title"
              type="text"
              className="input-glow"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="edit-desc">Description</label>
            <textarea 
              id="edit-desc"
              className="input-glow"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              rows={5}
            />
          </div>

          <div className="edit-form-actions" style={{ marginTop: '1rem' }}>
            <button type="button" className="btn-secondary" onClick={() => { setIsEditing(false); setEditTitle(todo.title); setEditDescription(todo.description); }}>
              <X size={16} /> Cancel
            </button>
            <button type="submit" className="btn-primary">
              <Check size={16} /> Save Changes
            </button>
          </div>
        </form>
      ) : (
        /* Details View */
        <div className="detail-content">
          <div className="detail-section">
            <span className="detail-label">Task Title</span>
            <h2 className="detail-title">{todo.title}</h2>
          </div>

          <div className="detail-section">
            <span className="detail-label">Description</span>
            <p className="detail-desc">
              {todo.description || <span style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>No description provided.</span>}
            </p>
          </div>

          <div className="detail-section" style={{ borderTop: '1px solid var(--border-light)', paddingTop: '1.25rem', display: 'flex', flexDirection: 'row', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              <Calendar size={15} />
              <span>Created: {formattedDate}</span>
            </div>
          </div>

          {/* Quick Details Actions */}
          <div className="detail-footer-actions">
            <button 
              className={todo.completed ? 'btn-secondary' : 'btn-primary'}
              onClick={handleToggleComplete}
              style={{ flexGrow: 1 }}
            >
              <CheckCircle2 size={16} />
              {todo.completed ? 'Mark as Pending' : 'Mark as Completed'}
            </button>
            
            <button 
              className="btn-secondary"
              onClick={() => setIsEditing(true)}
              style={{ gap: '0.5rem' }}
            >
              <Edit3 size={16} style={{ color: 'var(--color-accent)' }} />
              Edit Details
            </button>

            <button 
              className="btn-secondary"
              onClick={handleDelete}
              style={{ gap: '0.5rem', color: '#ef4444' }}
            >
              <Trash2 size={16} />
              Delete Task
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default TodoDetails;
