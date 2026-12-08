import express from "express"
import {
    addMovie,
    deleteMovie,
    dummy,
    getMovie,
    getMovieByID,
    updateMovie
} from "../controller/indexController.js"

const router = express.Router()

router.get("/", dummy)

// TEST ROUTE
// router.get("/movies", (req, res) => {
//     console.log("MOVIES ROUTE HIT")
//     res.send("Movie route working")
// })

router.post("/movies", addMovie)
router.get("/movies/", getMovie)
router.get("/movies/:id", getMovieByID)
router.put("/movies/:id", updateMovie)
router.delete("/movies/:id", deleteMovie)

export default router