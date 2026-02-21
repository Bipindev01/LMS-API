const express = require('express');
const userRouter = express.Router();
const {getUsers, createUser} = require('../controllers/userController')
const myLog = require('../middlewares/logger')

// localhost:3000/users
userRouter.get('/', getUsers)
userRouter.post('/', myLog, createUser)

module.exports = userRouter;