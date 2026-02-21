const getUsers = (req, res) => {
    res.send("From inside the userRouter");
}

const createUser = (req, res) => {
    const {name} = req.body
    res.send("User created successfully")
}

module.exports = {getUsers, createUser}