const express = require('express');
const userRouter = require('./routers/userRouter');
const courseRouter = require('./routers/courseRouter');
const app = express();

app.use(express.json())

const PORT = 3000;

// localhost:3000/courses
//courses - courseRouter

// localhost:3000/users
//users - userRouter
app.use('/users', userRouter);
app.use('/courses', courseRouter);

// localhost:3000
app.get('/', (req, res) => {
    res.send('Hello, World!');
})

app.listen(PORT, () =>{
    console.log(`Server is running on https://localhost:${PORT}`);
})