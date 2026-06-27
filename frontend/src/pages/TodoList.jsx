import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X, 
  ClipboardList, 
  AlertCircle 
} from 'lucide-react';

const API_URL = 'http://localhost:5000/todos';

function TodoList() {
  const navigate = useNavigate();
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Add Todo Form States
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');

  // Editing States
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  // Filter State: 'all' | 'pending' | 'completed'
  const [filter, setFilter] = useState('all');

  // Fetch all todos
  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setTodos(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching todos:', err);
      setError('Could not connect to the backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Add new todo
  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      const response = await axios.post(API_URL, {
        title: newTitle.trim(),
        description: newDescription.trim()
      });
      setTodos([...todos, response.data]);
      setNewTitle('');
      setNewDescription('');
    } catch (err) {
      console.error('Error adding todo:', err);
      alert('Failed to add task. Please try again.');
    }
  };

  // Toggle completed status
  const handleToggleComplete = async (id, currentStatus) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, {
        completed: !currentStatus
      });
      setTodos(todos.map(t => t.id === id ? response.data : t));
    } catch (err) {
      console.error('Error updating todo status:', err);
      alert('Failed to update task status.');
    }
  };

  // Delete a todo
  const handleDeleteTodo = async (e, id) => {
    e.stopPropagation(); // Avoid triggering navigation if clicking background
    if (!window.confirm('Are you sure you want to delete this task?')) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos(todos.filter(t => t.id !== id));
      if (editingId === id) {
        setEditingId(null);
      }
    } catch (err) {
      console.error('Error deleting todo:', err);
      alert('Failed to delete task.');
    }
  };

  // Enter edit mode
  const startEditing = (e, todo) => {
    e.stopPropagation();
    setEditingId(todo.id);
    setEditTitle(todo.title);
    setEditDescription(todo.description);
  };

  // Cancel editing
  const cancelEditing = (e) => {
    e.stopPropagation();
    setEditingId(null);
  };

  // Save edited todo
  const handleSaveEdit = async (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    if (!editTitle.trim()) return;

    try {
      const response = await axios.put(`${API_URL}/${id}`, {
        title: editTitle.trim(),
        description: editDescription.trim()
      });
      setTodos(todos.map(t => t.id === id ? response.data : t));
      setEditingId(null);
    } catch (err) {
      console.error('Error updating todo:', err);
      alert('Failed to save changes.');
    }
  };

  // Stats calculation
  const totalTodos = todos.length;
  const completedTodos = todos.filter(t => t.completed).length;
  const pendingTodos = totalTodos - completedTodos;

  // Filtered todos
  const filteredTodos = todos.filter(todo => {
    if (filter === 'completed') return todo.completed;
    if (filter === 'pending') return !todo.completed;
    return true;
  });

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Stats Dashboard */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Tasks</div>
          <div className="stat-val total">{totalTodos}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Pending</div>
          <div className="stat-val pending">{pendingTodos}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Completed</div>
          <div className="stat-val completed">{completedTodos}</div>
        </div>
      </div>

      {/* Add New Todo Form */}
      <form onSubmit={handleAddTodo} className="add-todo-form" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-light)', borderRadius: '14px', padding: '1.5rem' }}>
        <h2 style={{ marginBottom: '1.25rem', fontSize: '1.25rem', fontFamily: 'var(--font-heading)', textAlign: 'left' }}>
          Create New Task
        </h2>
        
        <div className="form-group">
          <label className="form-label" htmlFor="todo-title">Task Title</label>
          <input
            id="todo-title"
            type="text"
            className="input-glow"
            placeholder="What needs to be done?"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="todo-desc">Description (Optional)</label>
          <textarea
            id="todo-desc"
            className="input-glow"
            placeholder="Add some details about this task..."
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            rows={3}
          />
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%' }}>
          <Plus size={18} />
          Add Task
        </button>
      </form>

      {/* Todo List Operations */}
      <div>
        <div className="action-bar">
          <h2 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)' }}>Tasks</h2>
          
          <div className="filter-group">
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
              onClick={() => setFilter('pending')}
            >
              Pending
            </button>
            <button 
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>
        </div>

        {/* Load states */}
        {loading ? (
          <div className="loading-spinner" />
        ) : error ? (
          <div className="empty-state">
            <AlertCircle size={40} className="empty-icon" style={{ color: '#ef4444' }} />
            <p style={{ color: '#ef4444', fontWeight: '500' }}>{error}</p>
            <button onClick={fetchTodos} className="btn-secondary" style={{ marginTop: '0.5rem' }}>
              Retry Connection
            </button>
          </div>
        ) : filteredTodos.length === 0 ? (
          <div className="empty-state">
            <ClipboardList size={40} className="empty-icon" />
            <p>No tasks found in this category.</p>
          </div>
        ) : (
          <div className="todo-list">
            {filteredTodos.map((todo) => (
              <div 
                key={todo.id} 
                className={`todo-card ${todo.completed ? 'completed' : ''}`}
              >
                {editingId === todo.id ? (
                  /* Inline Edit Form */
                  <form onSubmit={(e) => handleSaveEdit(e, todo.id)} className="edit-card-form">
                    <input 
                      type="text" 
                      className="input-glow" 
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      required
                      placeholder="Task Title"
                      autoFocus
                    />
                    <textarea 
                      className="input-glow" 
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      placeholder="Task Description"
                      rows={2}
                    />
                    <div className="edit-form-actions">
                      <button type="button" className="btn-secondary" onClick={cancelEditing} style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
                        <X size={16} /> Cancel
                      </button>
                      <button type="submit" className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
                        <Check size={16} /> Save
                      </button>
                    </div>
                  </form>
                ) : (
                  /* Standard Card Layout */
                  <>
                    <div className="todo-main">
                      <label className="checkbox-container">
                        <input 
                          type="checkbox" 
                          checked={todo.completed} 
                          onChange={() => handleToggleComplete(todo.id, todo.completed)}
                        />
                        <span className="checkmark"></span>
                      </label>
                      <div className="todo-info">
                        <span 
                          className="todo-title-link"
                          onClick={() => navigate(`/todo?id=${todo.id}`)}
                        >
                          {todo.title}
                        </span>
                        {todo.description && (
                          <span className="todo-desc-preview">
                            {todo.description}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="todo-actions">
                      <button 
                        className="btn-icon edit" 
                        onClick={(e) => startEditing(e, todo)}
                        title="Edit Task"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button 
                        className="btn-icon delete" 
                        onClick={(e) => handleDeleteTodo(e, todo.id)}
                        title="Delete Task"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default TodoList;
