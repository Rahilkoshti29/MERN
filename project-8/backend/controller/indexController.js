import Booking from "../model/indexModel.js"
export const dummy = (req, res) => {
    res.send("API is working")
}
export const addBooking = async (req, res) => {
    try {
        const booking = await Booking.create(req.body)
        res.status(201).json(booking)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}
export const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
        res.status(200).json(bookings)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
export const deleteBooking = async (req, res) => {
    try {
        const booking = await Booking.findByIdAndDelete(req.params.id)
        if (!booking) return res.status(404).json({ message: "Booking not found" })
        res.status(200).json({ message: "Booking deleted successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
