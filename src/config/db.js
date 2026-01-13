import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
    __internal: {
        engine: {
            binary: "binary"
        }
    },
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
