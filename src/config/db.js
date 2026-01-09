import { PrismaClient } from "@prisma/client";

// import pkg from '@prisma/client';
// const { PrismaClient } = pkg;

const prisma = new PrismaClient({
    log: process.env.NODE_ENV === "development"
        ? ["query", "info", "warn", "error"]
        : ["error"],
});

const connectDB = async () => {
    try {
        await prisma.$connect();
        console.log("Db connected via Prisma");
    } catch (error) {
        console.log(`Database connection error ${error.message}`);
        process.exit(1);
    }
}

const disconnectDB = async () => {
    await prisma.$disconnect();
}

export { prisma, connectDB, disconnectDB };
