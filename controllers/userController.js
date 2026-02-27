const User = require('../models/userSchema');

//Get all users
const getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({
            success: true,
            data: users
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error while fetching users",
            error: error.message
        });
    }
}

//Get user by id
const getUserById = async (req, res) => {
    try {
        const userId = req.params?.id;

        // findById returns a single document or null
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid User Id",
            error: error.message
        });
    }
}

//Create a new user
const createUser = async(req, res) => {
    try {
            const user = new User(req.body);
            await user.save();
            res.status(201).json({user: user, message: "user created successfully"});
    } catch (error) {
        res.status(400).json({message: error.message})
    }
}

//Update user
const updateUser = async (req, res) => {
    try {
        const userId = req.params?.id;

        // findById returns a single document or null
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            req.body,
            {
                new: true, // Return the updated document
                runValidators: true // Enforce schema validation on update  
            }
        );

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            data: updatedUser,
            message: "User updated successfully"
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to update user",
            error: error.message
        });
    }
}

module.exports = {getUsers, createUser, getUserById, updateUser}