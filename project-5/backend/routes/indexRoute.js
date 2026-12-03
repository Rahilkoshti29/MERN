import express from "express"
import {
    dummy,
    addDriver,
    getDrivers,
    deleteDriver
} from "../controller/indexController.js"
const router = express.Router()
router.get("/", dummy)
router.post("/drivers", addDriver)
router.get("/drivers", getDrivers)
router.delete("/drivers/:id", deleteDriver)
export default router