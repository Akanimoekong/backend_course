import express from 'express';
const router = express.Router();
import { addToWatchList, removeFromWatchList, updateWatchList } from '../controllers/watchListController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { addToWatchListSchema, updateWatchListSchema } from '../validators/watchListValidator.js';

router.use(authMiddleware);

router.post('/', validateRequest(addToWatchListSchema), addToWatchList);

router.delete('/:id', removeFromWatchList);

router.put('/:id', validateRequest(updateWatchListSchema), updateWatchList);

// router.post('/login', login);

// router.post('/logout', logout);

export default router; 