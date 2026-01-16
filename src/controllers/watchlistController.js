import { prisma } from "../config/db.js";

const addWatchList = async (req, res) => {
  const { movieId, status, rating, notes } = req.body;

  try {
    const movie = await prisma.movie.findUnique({
      where: { id: movieId },
    });

    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    const existingInWatchlist = await prisma.watchlistItem.findUnique({
      where: {
        userId_movieId: {
          userId: req.user.id,
          movieId: movieId,
        },
      },
    });

    if (existingInWatchlist) {
      return res.status(400).json({ error: "Movie already in the watchlist" });
    }

    const watchlistItem = prisma.watchlistItem.create({
      data: {
        userId: req.user.id,
        movieId,
        status: status || "PLANNED",
        rating,
        notes,
      },
    });
    res.status(200).json({
      status: "succes",
      data: {
        watchlistItem,
      },
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const updateWatchlistItem = async (req, res) => {};

const removeFromWatchlist = async (req, res) => {};

export { addWatchList, updateWatchlistItem, removeFromWatchlist };
