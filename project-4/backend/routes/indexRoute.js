import express from "express"
import {
    dummy,
    addTeam,
    getTeams
} from "../controller/indexController.js"
const router = express.Router()
router.get("/", dummy)
router.post("/teams", addTeam)
router.get("/teams", getTeams)
export default router