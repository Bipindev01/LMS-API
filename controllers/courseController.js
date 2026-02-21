const getCourses = (req, res) => {
    res.send("From inside courseRouter");
}

const createCourses = (req, res) => {
    const {course} = req.body
    res.send('Course created successfully')
}

module.exports = {getCourses, createCourses}