// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { register, login, dashboard, logout } = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login);
router.get('/dashboard', dashboard);
router.post('/logout', logout); // ✅ Make sure this is POST

module.exports = router;
