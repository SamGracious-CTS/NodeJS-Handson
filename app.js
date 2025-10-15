require('dotenv').config();

const express = require('express');
const session = require('express-session');
const checkOrigin = require('./src/middleware/originValidation');

const userRoutes = require('./src/routes/userRoutes');
const setCustomHeaders = require('./src/middleware/setCustomHeader');
const authRoutes = require('./src/routes/authRoutes');
const logger = require('./src/middleware/logger');
const errorHandler = require('./src/middleware/errorHandler');
const setCSPHeader = require('./src/middleware/setCSPHeader');

const app = express();

app.use(express.json());
app.use(session({
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: true
}));

app.use(setCSPHeader);
app.use(setCustomHeaders);
app.use(logger);
app.use(checkOrigin);

app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);

app.use(errorHandler);

module.exports = app;
