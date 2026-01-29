const express = require('express');
const router = express.Router();
const {
  addTodo,
  getUserTodos,
  updateTodo,
  deleteTodo
} = require('../controllers/todo.controller');

router.post('/add-todo', addTodo);
router.get('/get-my-todo/:userId', getUserTodos);
router.put('/update-todo/:todoId', updateTodo);
router.delete('/delete-todo/:todoId');

module.exports = router;