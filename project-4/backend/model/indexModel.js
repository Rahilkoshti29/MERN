import mongoose from "mongoose"
const teamSchema = new mongoose.Schema({
    teamId: { type: String, required: true, unique: true },
    teamName: { type: String, required: true },
    coach: { type: String, required: true },
    category: { type: String, required: true, enum: ["Junior", "Senior"] },
    playersCount: { type: Number, required: true }
})
const Team = mongoose.model("Team", teamSchema, "teams")
export default Team