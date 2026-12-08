import mongoose from "mongoose"
const roomSchema = new mongoose.Schema({
    roomType: { type: String, required: true },
    pricePerNight: { type: Number, required: true },
    status: { type: String, enum: ["Available", "Booked"], default: "Available" }
})
const Room = mongoose.model("Room", roomSchema, "rooms")
export default Room