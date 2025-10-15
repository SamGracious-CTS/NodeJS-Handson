const express = require('express');
const bcrypt = require('bcryptjs');
const authorizeAllInOne = require('../middleware/authentication');
const users = require('../data/usersData');

const router = express.Router();

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);

  if (user && bcrypt.compareSync(password, user.passwordHash)) {
    req.session.userId = user.id;
    req.session.username = user.username;
    req.session.role = user.role;
    res.json({ message: 'Login successful', role: user.role });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

router.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).json({ message: 'Logout failed' });
    res.json({ message: 'Logged out successfully' });
  });
});

router.get('/profile', authorizeAllInOne(['admin', 'moderator', 'user']), (req, res) => {
  res.json({ message: `Welcome ${req.user.username}`, role: req.user.role });
});

router.get('/admin', authorizeAllInOne(['admin']), (req, res) => {
  res.json({ message: `Hello Admin ${req.user.username}` });
});

router.get('/mod-admin', authorizeAllInOne(['admin', 'moderator']), (req, res) => {
  res.json({ message: `Hello ${req.user.role} ${req.user.username}` });
});

module.exports = router;
