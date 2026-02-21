const express = require('express');
const userRouter = require('./routers/userRouter');
const courseRouter = require('./routers/courseRouter');
const app = express();

app.use(express.json())

const PORT = 3000;

// getting-started.js
const mongoose = require('mongoose');

main()
.then(() => console.log("DB connected..."))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect("mongodb+srv://bipindevb_db_user:hcjSJFdhzDdKGUvl@cluster0.awwn0ns.mongodb.net/courseDB");

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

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