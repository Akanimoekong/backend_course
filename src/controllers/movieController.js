import { prisma } from "../config/db.js";


const create_movie = async (req, res) => {
    const { title, overview, runtime, posterUrl, releaseYear, genres } = req.body;

    if (!title || !releaseYear) {
        return res.status(400).json({ error: 'Title and release year are required' });
    }
    const existingMovie = await prisma.movie.findFirst({
        where: {
            title: title,
            releaseYear: releaseYear,
        },
    });

    if (existingMovie) {
        return res.status(400).json({ error: 'Movie already exists with this title and release year' });
    }

    const movie = await prisma.movie.create({
        data: {
            title,
            releaseYear,
            createdBy: req.user.id,
            ...(overview && { overview }),
            ...(genres && { genres }),
            ...(runtime && { runtime }),
            ...(posterUrl && { posterUrl }),
        },
    });

    return res.status(201).json({
        status: 'success',
        message: 'Movie created successfully',
        data: movie,
    });
};

const getAllMovies = async (req, res) => { };

const updateMovie = async (req, res) => { };

const deleteMovie = async (req, res) => { };

export { create_movie, getAllMovies, updateMovie, deleteMovie };