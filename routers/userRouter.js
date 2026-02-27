const express = require('express');
const userRouter = express.Router();
const {getUsers, createUser, getUserById, updateUser} = require('../controllers/userController')
const myLog = require('../middlewares/logger')

// localhost:3000/users
userRouter.get('/', getUsers)

//Get a single user by id
userRouter.get('/:id', getUserById)

//Update user
userRouter.patch('/:id', updateUser)

// userRouter.

//Create a new user
userRouter.post('/', myLog, createUser)

module.exports = userRouter;