import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async(req , res , next) =>{
    const token = req.cookies.jwt;

    if(!token){
        return res.status(401).json({
            success: false,
            message: "Not authorized. Please log in.",
        });
    }

    let decoded;

    try {
        decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"]}
        );
    } catch {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired session",
        });
    }
    
    try {
        const user = await User.findById(decoded.userId);

        if(!user){
            return res.status(401).json({
                success: false,
                message: "User no longer exists",
            });
        }

        req.user = user;
        
        next();
    } catch (error) {
        next(error);
    }
};