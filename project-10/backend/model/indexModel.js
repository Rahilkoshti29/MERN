import mongoose from "mongoose"
const menuItemSchema = new mongoose.Schema({
    itemName: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    availability: { type: Boolean, default: true }
})
const MenuItem = mongoose.model("MenuItem", menuItemSchema, "menuItems")
export default MenuItem