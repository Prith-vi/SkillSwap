import bcrypt from "bcrypt";
import User from "../models/User.js";
import generateToken,{ cookieOptions } from "../utils/generateToken.js";

const publicUser = (user) => ({
    _id: user._id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    bio: user.bio,
    department: user.department,
    skillsOffered: user.skillsOffered,
    skillsWanted: user.skillsWanted,
    isAvailable: user.isAvailable,
});

export const registerUser = async(req, res, next) => {
    try{
        const {name, email, password} = req.body || {};
        if(
            typeof name !== "string" || 
            typeof email !== "string" ||
            typeof password !== "string"||
            !name.trim() ||
            !email.trim() ||
            !password
        ){
            return res.status(400).json({
                succes: false,
                message: "All fields are required",
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailRegex.test(normalizedEmail)){
            return res.status(400).json({
                success: false,
                message: "Invalid email address",
            });
        }

        if(
            password.length < 8 ||
            Buffer.byteLength(password, "utf8") > 72
        ){
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters and at most 72 bytes",
            });
        }

        const existingUser = await User.findOne({
            email: normalizedEmail,
        });
        
        if(existingUser){
            return res.status(409).json({
                succes: false,
                message: "Email is already registered",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            name,
            email: normalizedEmail,
            password: hashedPassword
        });

        generateToken(res, user._id.toString());

        res.status(201).json({
            succes: true,
            message: "Registration successful",
            user: publicUser(user),
        });
    }catch(error){
        if(error.code === 11000){
            return res.status(409).json({
                succes: false,
                message: "Email is already registered"
            });
        }

        if(error.name === "ValidationError"){
            return res.status(400).json({
                succes: false,
                message: error.message,
            });
        }

        next(error);
    }
};

export const loginUser = async(req,res,next) => {
    try {
        const {email, password} = req.body || {};

        if(
            typeof email != "string" ||
            typeof password != "string" ||
            !email.trim() ||
            !password ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid email and password are required",
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase(),
        }).select("+password");

        if(!user || !(await bcrypt.compare(password, user.password))){
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        generateToken(res, user._id.toString());

        res.status(200).json({
            succes:true,
            message: "Login successful",
            user: publicUser(user),
        });
    } catch (error) {
        next(error);
    }
};

export const logoutUser = (req, res) => {
  res.clearCookie("jwt", cookieOptions());

  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

export const getMe = (req,res) => {
    res.status(200).json({
        success: true,
        user: publicUser(req.user),
    });
};