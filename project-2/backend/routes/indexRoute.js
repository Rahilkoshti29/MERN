import express from "express"

import {
    dummy,
    addRoom,
    getRooms,
    bookRoom
} from "../controller/indexController.js"

const router = express.Router()
router.get("/", dummy)
router.post("/rooms", addRoom)
router.get("/rooms", getRooms)
router.put("/rooms/:id/book", bookRoom)
export default router
