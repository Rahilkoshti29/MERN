import mongoose from "mongoose"
const memberSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    membershipType: { type: String, required: true },
    joinDate: { type: Date, default: Date.now }
})
const Member = mongoose.model("Member", memberSchema, "members")
export default Member