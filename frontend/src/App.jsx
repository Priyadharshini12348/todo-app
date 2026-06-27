import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TodoList from './pages/TodoList';
import TodoDetails from './pages/TodoDetails';
import { CheckSquare } from 'lucide-react';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <header>
          <div className="logo-container">
            <CheckSquare size={32} className="logo-icon" />
            <h1>Taskify</h1>
          </div>
          <p className="subtitle">Premium Task Space</p>
        </header>

        <Routes>
          <Route path="/" element={<TodoList />} />
          <Route path="/todo" element={<TodoDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
