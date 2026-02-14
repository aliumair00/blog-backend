import User from "../models/user.js";
import jwt from "jsonwebtoken";

//generate token
const generatetoken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" })
}

//Signup
export const signUp = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existUser = await User.findOne({ email })
        if (existUser) {
            return res.status(400).json({
                success: false,
                message: "user already exist"
            })
        }
        const user = await User.create({
            name,
            email,
            password
        })
        res.status(201).json({
            success: true,
            message: "Signup successfully",
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generatetoken(user._id)
            },
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "internal server Error",
            error: error.message,
        })
    }
}

//Login
export const logIn = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "user not found"
            })
        }
        const isMatch = await user.comparePassword(password)
        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "invalid credentials"
            })
        }
        res.status(200).json({
            success: true,
            message: "Login successfully",
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generatetoken(user._id)
            },
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "internal server Error",
            error: error.message,
        })
    }
}

