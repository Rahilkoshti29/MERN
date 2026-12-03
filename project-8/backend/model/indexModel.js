import mongoose from "mongoose"
const bookingSchema = new mongoose.Schema({
    customerName: { type: String, required: true },
    serviceType: { type: String, required: true },
    date: { type: Date, required: true },
    amount: { type: Number, required: true }
})
const Booking = mongoose.model("Booking", bookingSchema, "bookings")
export default Booking