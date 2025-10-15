const express = require('express');
const router = express.Router();
const { getUsers, createUser, getUserByID , getError} = require('../controllers/userController');

router.get('/', getUsers);
router.get('/:id', getUserByID);
router.post('/', createUser);


module.exports = router;
