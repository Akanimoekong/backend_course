import express from 'express';
import cookieParser from 'cookie-parser';
import { config } from 'dotenv';
import { connectDB, disconnectDB } from './config/db.js';
import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import watchListRoutes from "./routes/watchListRoutes.js";
config();
connectDB();

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/movies", movieRoutes);
app.use("/auth", authRoutes);
app.use("/watchlist", watchListRoutes);

const port = process.env.PORT || 5001;


const server = app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});

process.on("unhandledRejection", (err) => {
    console.log(`Unhandled Rejection: ${err.message}`);
    server.close(async () => {
        await disconnectDB();
        process.exit(1);
    });
});

process.on("uncaughtException", (err) => {
    console.log(`Uncaught Exception: ${err.message}`);
    server.close(async () => {
        await disconnectDB();
        process.exit(1);
    });
});

process.on("SIGTERM", async () => {
    console.log("SIGTERM received, shutting down gracefully");
    server.close(async () => {
        await disconnectDB();
        process.exit(0);
    });
});

// baseUrl http://localhost:5001