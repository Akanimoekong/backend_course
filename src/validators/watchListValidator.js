import { z } from "zod";

const addToWatchListSchema = z.object({
    movieId: z.string().uuid().optional(),
    status: z.enum(['PLANNED', 'WATCHING', 'COMPLETED', 'DROPPED'], {
        error: () => ({
            message: 'Status must be PLANNED, WATCHING, COMPLETED or DROPPED',
        })
    }).optional(),
    rating: z.coerce
        .number()
        .int("Rating must be an integer")
        .min(1, "Rating must be between 1 and 10")
        .max(10, "Rating must be between 1 and 10")
        .optional(),
    notes: z.string().optional(),
});

const updateWatchListSchema = z.object({
    status: z.enum(['PLANNED', 'WATCHING', 'COMPLETED', 'DROPPED'], {
        error: () => ({
            message: 'Status must be PLANNED, WATCHING, COMPLETED or DROPPED',
        })
    }).optional(),
    rating: z.coerce
        .number()
        .int("Rating must be an integer")
        .min(1, "Rating must be between 1 and 10")
        .max(10, "Rating must be between 1 and 10")
        .optional(),
    notes: z.string().optional(),
});

export { addToWatchListSchema, updateWatchListSchema };