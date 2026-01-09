import express from 'express';
import { config } from 'dotenv';
import { connectDB,disconnectDB} from './config/db.js';
import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js";
config();
connectDB();

const app = express();

app.use("/movies", movieRoutes);
app.use("/auth", authRoutes);

const port = process.env.PORT || 5001;
 

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});

process.on("unhandledRejection", (err) => {
    console.log(`Unhandled Rejection: ${err.message}`);
    server.close(async() => {
        await disconnectDB();
        process.exit(1);
    });
});

process.on("uncaughtException", (err) => {
    console.log(`Uncaught Exception: ${err.message}`);
    server.close(async() => {
        await disconnectDB();
        process.exit(1);
    });
});

process.on("SIGTERM", async () => {
    console.log("SIGTERM received, shutting down gracefully");
    server.close(async() => {
        await disconnectDB();
        process.exit(0);
    });
});

// baseUrl http://localhost:5001