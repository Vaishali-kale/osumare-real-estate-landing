import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'https://osumare-task-api.onrender.com/tasks';

function App() {
  // Contact Form State
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  // Task API State (Uses the API_URL correctly)
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskFilter, setTaskFilter] = useState('all');
  const [apiError, setApiError] = useState('');

  // Automatically fetch data array objects when filter shifts
  useEffect(() => {
    fetchLiveTasks();
  }, [taskFilter]);

  // READ: Fetch tasks from the live Render API
  const fetchLiveTasks = async () => {
    try {
      setApiError('');
      let url = API_URL;
      if (taskFilter !== 'all') {
        url += `?completed=${taskFilter === 'completed'}`;
      }
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to retrieve task data streams.');
      const result = await response.json();
      setTasks(result.data || result);
    } catch (err) {
      setApiError('Unable to sync with live backend API.');
    }
  };

  // CREATE: Submit a new task item to the live Render API
  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!taskTitle.trim() || !taskDesc.trim()) {
      setApiError('Please fill out both the title and description fields.');
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: taskTitle, description: taskDesc }),
      });

      if (!response.ok) throw new Error('Failed to append task item.');
      setTaskTitle('');
      setTaskDesc('');
      fetchLiveTasks(); 
    } catch (err) {
      setApiError(err.message);
    }
  };

  // UPDATE: Toggle complete status flag on the server
  const handleToggleComplete = async (id, currentStatus) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !currentStatus }),
      });
      if (!response.ok) throw new Error('Failed to update task state.');
      fetchLiveTasks();
    } catch (err) {
      setApiError(err.message);
    }
  };

  // DELETE: Remove task completely from the array database
  const handleDeleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to purge task.');
      fetchLiveTasks();
    } catch (err) {
      setApiError(err.message);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      setFormStatus('Please complete all mandatory form fields.');
      return;
    }
    setFormStatus('Thank you! Your query message has been received successfully.');
    setFormData({ fullName: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="landing-scope">
      {/* Accessibility Compliant Header Navigation */}
      <header className="global-header">
        <nav className="nav-container" aria-label="Primary Navigation">
          <div className="brand-logo">
            <span className="logo-accent">Osumare</span> Marketing Solutions
          </div>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#tasks">Task Dashboard</a></li>
            <li><a href="#culture">Culture</a></li>
            <li><a href="#contact" className="cta-nav-btn">Get In Touch</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section id="about" className="hero-viewport">
          <div className="hero-content">
            <h1>Empowered by Data, <br/><span className="highlight-text">Designed for Clarity</span></h1>
            <p>Enhancing your digital competitiveness through deep analytics, precision engineering, and cutting-edge operational frameworks.</p>
            <a href="#contact" className="action-button">Explore Services</a>
          </div>
        </section>

        <section id="services" className="services-viewport">
          <div className="section-title-wrap">
            <h2>Our Core Capabilities</h2>
            <p>Discover why businesses consistently place their digital trust in Osumare.</p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="card-icon" aria-hidden="true">🎨</div>
              <h3>Branding Identity</h3>
              <p>Sharing deep artistry opinions and deliberate conceptual strategies behind every visual and layout milestone choose.</p>
            </div>
            <div className="service-card">
              <div className="card-icon" aria-hidden="true">💻</div>
              <h3>Web Development</h3>
              <p>Exquisite performance-optimized code engineering where each frame and pixel satisfies fluid screen dimensions.</p>
            </div>
            <div className="service-card">
              <div className="card-icon" aria-hidden="true">📈</div>
              <h3>Digital Marketing</h3>
              <p>A comprehensive 360-degree approach stretching from social platforms to search engines with fine analytics.</p>
            </div>
          </div>
        </section>

        {/* New Live Connected Task CRUD Operations Section */}
        <section id="tasks" className="contact-viewport">
          <div className="form-card-container" style={{ background: '#f8fafc', marginBottom: '40px' }}>
            <h2>Internal Task System Dashboard</h2>
            <p>Add, filter, and modify live items running on your Render cloud architecture container.</p>

            {apiError && <div className="status-toast" style={{ background: '#fee2e2', color: '#991b1b', padding: '10px', borderRadius: '6px', textAlign: 'center', margin: '10px 0' }} role="alert">{apiError}</div>}

            <form onSubmit={handleCreateTask} className="inquiry-form" style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input type="text" placeholder="Task Title *" value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
              <input type="text" placeholder="Task Description *" value={taskDesc} onChange={(e) => setTaskDesc(e.target.value)} style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
              <button type="submit" className="submit-btn" style={{ padding: '10px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Create Task</button>
            </form>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '20px' }}>
              <button type="button" onClick={() => setTaskFilter('all')} style={{ padding: '6px 12px', borderRadius: '20px', border: '1px solid #cbd5e1', cursor: 'pointer', background: taskFilter === 'all' ? '#1e293b' : 'white', color: taskFilter === 'all' ? 'white' : '#334155' }}>All</button>
              <button type="button" onClick={() => setTaskFilter('pending')} style={{ padding: '6px 12px', borderRadius: '20px', border: '1px solid #cbd5e1', cursor: 'pointer', background: taskFilter === 'pending' ? '#1e293b' : 'white', color: taskFilter === 'pending' ? 'white' : '#334155' }}>Pending</button>
              <button type="button" onClick={() => setTaskFilter('completed')} style={{ padding: '6px 12px', borderRadius: '20px', border: '1px solid #cbd5e1', cursor: 'pointer', background: taskFilter === 'completed' ? '#1e293b' : 'white', color: taskFilter === 'completed' ? 'white' : '#334155' }}>Completed</button>
            </div>

            <div style={{ display: 'flex', flexArrangement: 'column', gap: '12px', flexDirection: 'column' }}>
              {tasks.length === 0 ? <p style={{ textAlign: 'center', color: '#64748b' }}>No active tasks available right now.</p> : tasks.map(task => (
                <div key={task.id} style={{ padding: '15px', background: 'white', borderRadius: '6px', border: '1px solid #e2e8f0', borderLeft: task.completed ? '5px solid #22c55e' : '5px solid #cbd5e1' }}>
                  <h4 style={{ textDecoration: task.completed ? 'line-through' : 'none', color: '#1e293b' }}>{task.title}</h4>
                  <p style={{ fontSize: '0.9rem', color: '#475569', marginBottom: '10px' }}>{task.description}</p>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button type="button" onClick={() => handleToggleComplete(task.id, task.completed)} style={{ padding: '4px 10px', fontSize: '0.8rem', cursor: 'pointer', border: '1px solid #cbd5e1', background: 'white', borderRadius: '4px' }}>
                      {task.completed ? 'Mark Pending' : 'Complete'}
                    </button>
                    <button type="button" onClick={() => handleDeleteTask(task.id)} style={{ padding: '4px 10px', fontSize: '0.8rem', cursor: 'pointer', background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px' }}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="culture" className="culture-viewport">
          <div className="culture-container">
