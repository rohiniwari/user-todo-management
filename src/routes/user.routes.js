const express = require('express');
const router = express.Router();
const { signupUser, deleteUser } = require('../controllers/user.controller');

router.post('/signup', signupUser);
router.delete('/:userId', deleteUser);

module.exports = router;