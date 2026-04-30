import User from "../models/userModel.js";
import jwt from "jsonwebtoken";

const generateToken = (id) => {
    return jwt.sign({id},process.env.JWT_SECRET,{
        expiresIn: process.env.JWT_EXPIRES_IN,
    })
}

const registerUser = async (req,res,next) => {
    try {
        const {name,email,password} = req.body;

        const userExists = await User.findOne({email});
        if(userExists){
            res.status(400);
            throw new Error("User already exits with this email");
        }
        const user = await User.create({name,email,password});

        res.status(201).json({
            success: true,
            messgae: "User created successfully",
            data : {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id)
            }
        })
    } catch (error) {
        next(error)
    }
}


const loginUser = async (req,res,next) => {
    try {
         const {email,password} = req.body;

         const user = await User.findOne({email});
         if(!user){
            res.status(401);
            throw new Error("Invalid email or password");
         }

         const isMatch = await User.matchPassword(password);
         if(!isMatch){
            res.status(401);
            throw new Error("Invalid email or password");
         }

         res.status(200).json({
            success:true,
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                roel: user.role,
                token: generateToken(user._id)
            }
         })
    } catch (error) { 
         next(error);
    }
}

const logoutUser = async (req,res,next) => {
    try {
        res.status(200).json({
            success: true,
            message: "Logged out successfully"
        })
    } catch (error) {
        next(error);
    }
}

const getUserProfile = async (req,res,next) => {
    try {
        const user = await User.findById(req.user?.id).select("-password");

        if(!user){
            res.status(404);
            throw new Error("User not found");
        }

        res.status(200).json({
            success:true,
            data:user,
        })
    } catch (error) {
        next(error);
    }
}

const updateUserProfile = async (req,res,next) => {
    try {
        const user = await User.findById(req.user?.id);

        if(!user){
            res.status(200);
            throw new Error("User not found");
        }

        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;

        if(req.body.password){
            user.password = req.body.password;
        }

        const updatedUser = await user.save();

        res.status(200).json({
            success: true,
            data: {
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                role: updatedUser.role,
                token:generateToken(updatedUser._id)
            }
        })

    } catch (error) {
        next(error);
    }
}

export {registerUser,loginUser,logoutUser,getUserProfile,updateUserProfile};