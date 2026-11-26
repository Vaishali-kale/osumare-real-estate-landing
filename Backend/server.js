const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


let tasks = [
  { id: 1, title: "Review Figma Assets", description: "Extract branding guidelines from Osumare mockups", completed: true, createdAt: new Date("2026-11-24T10:00:00Z") },
  { id: 2, title: "Build React App Shell", description: "Setup modular semantic layout structures", completed: false, createdAt: new Date("2026-11-25T14:30:00Z") },
  { id: 3, title: "Optimize Landing Page Elements", description: "Configure lazy loading and compress images", completed: false, createdAt: new Date("2026-11-26T09:15:00Z") }
];
let nextId = 4;


app.get('/tasks', (req, res) => {
  try {
    let resultTasks = [...tasks];
    const { completed, sort, page = 1, limit = 10 } = req.query;

    
    if (completed !== undefined) {
      const targetStatus = completed === 'true';
      resultTasks = resultTasks.filter(t => t.completed === targetStatus);
    }

    
    if (sort === 'asc') {
      resultTasks.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sort === 'desc') {
      resultTasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    
    const totalItems = resultTasks.length;
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = pageNum * limitNum;
    
    const paginatedResults = resultTasks.slice(startIndex, endIndex);

    res.status(200).json({
      meta: {
        totalItems,
        currentPage: pageNum,
        totalPages: Math.ceil(totalItems / limitNum),
        limit: limitNum
      },
      data: paginatedResults
    });
  } catch (error) {
    res.status(500).json({ error: "An internal server error occurred while retrieving tasks." });
  }
});


app.get('/tasks/:id', (req, res) => {
  const targetId = parseInt(req.params.id, 10);
  const task = tasks.find(t => t.id === targetId);
  
  if (!task) {
    return res.status(404).json({ error: `Task with explicit ID ${targetId} could not be found.` });
  }
  res.status(200).json(task);
});


app.post('/tasks', (req, res) => {
  const { title, description } = req.body;

  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: "Validation Error: 'title' is required and must be a non-empty string." });
  }
  if (!description || typeof description !== 'string' || description.trim() === '') {
    return res.status(400).json({ error: "Validation Error: 'description' is required and must be a non-empty string." });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    description: description.trim(),
    completed: false,
    createdAt: new Date()
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});


app.put('/tasks/:id', (req, res) => {
  const targetId = parseInt(req.params.id, 10);
  const task = tasks.find(t => t.id === targetId);

  if (!task) {
    return res.status(404).json({ error: `Task with explicit ID ${targetId} could not be found.` });
  }

  const { title, description, completed } = req.body;

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: "Validation Error: 'title' cannot be updated to an empty string." });
    }
    task.title = title.trim();
  }

  if (description !== undefined) {
    if (typeof description !== 'string' || description.trim() === '') {
      return res.status(400).json({ error: "Validation Error: 'description' cannot be updated to an empty string." });
    }
    task.description = description.trim();
  }

  if (completed !== undefined) {
    if (typeof completed !== 'boolean') {
      return res.status(400).json({ error: "Validation Error: 'completed' flag must be a primitive boolean values." });
    }
    task.completed = completed;
  }

  res.status(200).json(task);
});


app.delete('/tasks/:id', (req, res) => {
  const targetId = parseInt(req.params.id, 10);
  const taskIndex = tasks.findIndex(t => t.id === targetId);

  if (taskIndex === -1) {
    return res.status(404).json({ error: `Task with explicit ID ${targetId} could not be found.` });
  }

  tasks.splice(taskIndex, 1);
  res.status(200).json({ message: `Task ${targetId} has been successfully deleted.` });
});


app.use((req, res) => {
  res.status(404).json({ error: "The requested route resource was not found on this server." });
});

app.listen(PORT, () => {
  console.log(`Osumare Task API listening perfectly on Port: ${PORT}`);
});
