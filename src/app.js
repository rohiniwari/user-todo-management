const express = require('express');
const userRoutes = require('./routes/user.routes');
const todoRoutes = require('./routes/todo.routes');

const app = express();
app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/todos', todoRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'User–Todo Management API running' });
});

module.exports = app;