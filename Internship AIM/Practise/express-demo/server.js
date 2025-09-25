// server.js
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json()); // to parse JSON bodies

let users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' }
];

// ✅ GET: fetch all users
app.get('/users', (req, res) => {
  res.json(users);
});

// ✅ POST: create new user
app.post('/users', (req, res) => {
  const newUser = { id: Date.now(), name: req.body.name };
  users.push(newUser);
  res.status(201).json(newUser);
});

// ✅ PUT: update existing user
app.put('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).send('User not found');

  user.name = req.body.name;
  res.json(user);
});

// ✅ DELETE: remove a user
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  users = users.filter(u => u.id !== id);
  res.status(204).send();
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
