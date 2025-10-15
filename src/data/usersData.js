const bcrypt = require('bcryptjs');

const users = [
  { id: 1, username: 'alice', passwordHash: bcrypt.hashSync('password123', 10), role: 'user' },
  { id: 2, username: 'bob', passwordHash: bcrypt.hashSync('adminpass', 10), role: 'admin' },
  { id: 3, username: 'charlie', passwordHash: bcrypt.hashSync('moderatorpass', 10), role: 'moderator' }
];

module.exports = users;
