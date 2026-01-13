import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const addToWatchList = async (req, res) => {
    const { movieId, status, rating, notes } = req.body;

    const movie = await prisma.movie.findUnique({
        where: { id: movieId },
    });


    if (!movie) {
        return res.status(404).json({ error: 'Movie not found' });
    }

    //Check if movie already in watchlist
    const existingInWatchList = await prisma.watchListItem.findUnique({
        where: {
            userId_movieId: {
                userId: req.user.id,
                movieId: movieId
            }
        },
    });

    if (existingInWatchList) {
        return res.status(400).json({ error: 'Movie already in watchlist' });
    }

    //Add movie to watchlist
    const watchListItem = await prisma.watchListItem.create({
        data: {
            userId: req.user.id,
            movieId,
            status: status || 'PLANNED',
            rating,
            notes,
        },
    });

    return res.status(201).json({
        status: 'success',
        message: 'Movie added to watchlist',
        data: watchListItem,
    });

};

const removeFromWatchList = async (req, res) => {
    console.log(req.params.id);

    const searchWatchList = await prisma.watchListItem.findUnique({
        where: {
            id: req.params.id,
        },
    });

    if (!searchWatchList) {
        return res.status(404).json({ error: 'Movie not found in watchlist' });
    }
    if (searchWatchList.userId !== req.user.id) {
        return res.status(403).json({ error: 'You are not authorized to remove this movie from watchlist' });
    }
    //Remove movie from watchlist
    const watchListItem = await prisma.watchListItem.delete({
        where: {
            id: req.params.id,
        },
    });

    return res.status(200).json({
        status: 'success',
        message: 'Movie removed from watchlist',
        data: watchListItem,
    });

};


const updateWatchList = async (req, res) => {
    console.log(req.params.id);

    const { status, rating, notes } = req.body;

    const searchWatchList = await prisma.watchListItem.findUnique({
        where: {
            id: req.params.id,
        },
    });

    if (!searchWatchList) {
        return res.status(404).json({ error: 'Movie not found in watchlist' });
    }
    if (searchWatchList.userId !== req.user.id) {
        return res.status(403).json({ error: 'You are not authorized to update this movie from watchlist' });
    }
    //Update movie in watchlist

    const updateData = {};
    if (status !== undefined) updateData.status = status.toUpperCase();
    if (rating !== undefined) updateData.rating = rating;
    if (notes !== undefined) updateData.notes = notes;

    console.log(updateData);


    const watchListItem = await prisma.watchListItem.update({
        where: {
            id: req.params.id,
        },
        data: updateData,
    });

    return res.status(200).json({
        status: 'success',
        message: 'Movie updated in watchlist',
        data: watchListItem,
    });

};

export { addToWatchList, removeFromWatchList, updateWatchList };



