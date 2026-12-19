const express = require('express');
const path = require('node:path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let tasks = [
  { id: 1, title: 'Review the Lab 3 instructions', completed: false },
  { id: 2, title: 'Run the application', completed: false }
];
let nextId = 3;

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'lab-03-task-api' });
});

app.get('/api/tasks', (_req, res) => {
  res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
  const title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
  if (!title) {
    return res.status(400).json({ error: 'Task title is required.' });
  }

  const task = { id: nextId++, title, completed: false };
  tasks.push(task);
  return res.status(201).json(task);
});

app.patch('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((item) => item.id === id);

  if (!task) {
    return res.status(404).json({ error: 'Task not found.' });
  }
  if (typeof req.body.completed !== 'boolean') {
    return res.status(400).json({ error: 'completed must be true or false.' });
  }

  task.completed = req.body.completed;
  return res.json(task);
});

app.delete('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const existingLength = tasks.length;
  tasks = tasks.filter((item) => item.id !== id);

  if (tasks.length === existingLength) {
    return res.status(404).json({ error: 'Task not found.' });
  }
  return res.status(204).send();
});

if (require.main === module) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Lab 3 application listening on port ${PORT}`);
  });
}

module.exports = app;
