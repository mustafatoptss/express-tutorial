import express, { Router } from "express";
import { addWatchList, updateWatchlistItem,removeFromWatchlist } from "../controllers/watchlistController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequestMiddleware.js";
import { addToWatchlistSchema } from "../validators/watchlistValidators.js";

const router = Router();
router.use(authMiddleware)

router.post("/",validateRequest(addToWatchlistSchema),addWatchList);
router.delete("/:id",removeFromWatchlist);
router.put("/:id",updateWatchlistItem);




export default router