const express = require('express');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(morgan('dev'));
app.use(express.json());

const students = [
  { id: 101, name: 'Amit Kumar', course: 'MBA', marks: 85 },
  { id: 102, name: 'Priya Singh', course: 'MBA', marks: 88 },
  { id: 103, name: 'Rahul Yadav', course: 'MBA', marks: 82 }
];

// Fixed routes
app.get('/', (req, res) => {
  res.send('Student API - LAB04');
});

app.get('/roehampton', (req, res) => {
  res.send('Welcome to the University of Roehampton routing exercise.');
});

app.get('/students', (req, res) => {
  res.json(students);
});

// Named URL parameter: :id
app.get('/hello/:id', (req, res) => {
  res.json({ message: `Hello, ${req.params.id}` });
});

app.get('/user/:name', (req, res) => {
  res.json({ message: `User name: ${req.params.name}` });
});

app.get('/student/:name/:id', (req, res) => {
  res.json({
    name: req.params.name,
    id: req.params.id
  });
});

// Record lookup by ID (reference implementation using in-memory data).
// Replace this lookup with the parameterised database query required by
// the official university scaffold if your lab sheet specifies MySQL.
app.get('/student-record/:id', (req, res) => {
  const studentId = Number(req.params.id);
  const student = students.find((item) => item.id === studentId);

  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }
  return res.json(student);
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}

module.exports = app;
