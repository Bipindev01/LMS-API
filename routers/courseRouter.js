const express = require('express');
const { createCourses, getCourses } = require('../controllers/courseController');
const myCourse = require('../middlewares/myCourse');
const courseRouter = express.Router();


// localhost:3000/courses
courseRouter.get('/', getCourses);
courseRouter.post('/', myCourse, createCourses)


module.exports = courseRouter;