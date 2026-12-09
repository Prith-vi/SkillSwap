import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";

const app = express();

//Security middleware

app.use(helmet());

//CORS configuration

app.use(
    cors({
        origin: process.env.URL || "http://localhost:5173",
        credentials: true,
    })
);

//Request parsing middleware

app.use(express.json({limit: "1mb"}));
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());

app.use((req, res, next) => {
    const allowedOrigin = process.env.URL || "http://localhost:5173";
    const origin = req.get("origin");

    if(
        ["POST", "PUT", "PATCH" , "DELETE"].includes(res.method) &&
        origin &&
        origin != allowedOrigin
    ) {
        return res.status(403).json({
            success: false,
            message: "Origin not allowed",
        });
    }
    next();
});

//Root endpoint

app.get('/', (req,res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to SkillSwap API",
    });
});

//Health check endpoint
app.get("/api/health", (req, res) => {
    const isConnected = mongoose.connection.readyState === 1;

    res.status(isConnected ? 200 : 503).json({
        success: isConnected,
        database: isConnected ? "connected" : "disconnected",
    });
});

app.use("/api/auth", authRoutes);

//Unknown Endpoints

app.use((req,res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});

//Global Error Handler

app.use((err,req,res, next) => {
    console.error(err.message);
    if(res.headerSent){
        return next(err);
    }
    const statusCode = err.status || err.statusCode || 500;
    res.status(statusCode).json({
        success: false,
        message: statusCode >= 500 && process.env.NODE_ENV === "production"
         ? "Internal server error" : err.message || "Internal server error",
    });
});

export default app;
