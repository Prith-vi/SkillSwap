import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import mongoose from 'mongoose';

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

//Root endpoint

app.get('/', (req,res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to SkillSwap API",
    });
});

//Health check endpoint

app.get("/api/health", (req,res) =>{
    const isConnected = mongoose.connection.readyState === 1;
    res.status(isConnected ? 200 : 503).json({
        success: isConnected,
        message: "SkillSwap API is running",
        database: isConnected ? "connected" : "disconnected",
        timestamp: new Date().toISOString(),
    });
});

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
    const statusCode = err.status || err.statusCode || 500;
    res.status(statusCode).json({
        success: false,
        message: statusCode >= 500 && process.env.NODE_ENV === "production"
         ? "Internal server error" : err.message || "Internal server error",
    });
});

export default app;
