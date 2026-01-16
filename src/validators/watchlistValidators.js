import {z} from "zod";
const addToWatchlistSchema = z.object({
    movieId: z.string().uuid(),
    status: z.enum([
        "PLANNED",
        "WATCHING",
        "COMPLATED",
        "DROPPED"
    ],{
        error: ()=>({
            message: "Status must be one of PLANNED, WATCHING,COMPLATED,DROPPED"
        })
    }).optional(),
    rating: z.coerce.number().int("Rating must be a integer").min(1,"Rating must be between 1 to 10").max(10,"Rating must be between 1 to 10"),
});
export {addToWatchlistSchema}