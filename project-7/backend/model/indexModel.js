import mongoose from "mongoose"
const medicineSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, required: true },
    stock: { type: Number, required: true },
    price: { type: Number, required: true }
})
const Medicine = mongoose.model("Medicine", medicineSchema, "medicines")
export default Medicine