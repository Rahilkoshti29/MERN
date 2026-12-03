import express from "express"
import {
    dummy,
    addBooking,
    getBookings,
    deleteBooking
} from "../controller/indexController.js"
const router = express.Router()
router.get("/", dummy)
router.post("/bookings", addBooking)
router.get("/bookings", getBookings)
router.delete("/bookings/:id", deleteBooking)
export default router