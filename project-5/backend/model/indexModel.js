import mongoose from "mongoose"
const driverSchema = new mongoose.Schema({
    name: { type: String, required: true },
    licenseNumber: { type: String, required: true, unique: true },
    experienceYears: { type: Number, required: true },
    contact: { type: String, required: true }
})
const Driver = mongoose.model("Driver", driverSchema, "drivers")
export default Driver
