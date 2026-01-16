import express from 'express';
import { createMovieSchema } from '../validators/movieValidators.js';
import { validateRequest } from '../middleware/validateRequest.js';

import { getAllMovies, create_movie, updateMovie, deleteMovie } from '../controllers/movieController.js';
import authMiddleware from '../middleware/authMiddleware.js';
const router = express.Router();

router.use(authMiddleware);

router.get('/getAllMovies', getAllMovies);

router.post('/create_movie', validateRequest(createMovieSchema), create_movie);

router.put('/update', validateRequest(createMovieSchema), updateMovie);

router.delete('/delete/:id', deleteMovie);

export default router;
