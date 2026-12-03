import express from "express"
import {
    dummy,
    addMenuItem,
    getMenuItems,
    deleteMenuItem
} from "../controller/indexController.js"
const router = express.Router()
router.get("/", dummy)
router.post("/menuitems", addMenuItem)
router.get("/menuitems", getMenuItems)
router.delete("/menuitems/:id", deleteMenuItem)
export default router
