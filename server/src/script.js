import "dotenv/config";
import app from "./app.js";
import connectDB  from "./config/db.js";

import dns from "node:dns/promises";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const PORT = process.env.PORT || 5000;
const startServer = async () => {
    try{
        if(!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32){
            throw new Error("A secure JWT_SECRET is required");
        }
        
        await connectDB();

        const server = app.listen(PORT, () => {
            console.log(`SkillSwap server running on port ${PORT}`);
            console.log(`Environment: ${process.env.NODE_ENV}`);
            console.log(`API http://localhost:${PORT}`);
        });

        server.on("error", (error) => {
            console.error("Server error:", error.message);
            process.exit(1);
        });
    }catch(error){
        console.error("Server startup failed:" , error.message);
        process.exit(1);

    }
};

startServer();