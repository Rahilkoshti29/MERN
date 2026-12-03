import mongoose from "mongoose"
const applicationSchema = new mongoose.Schema({
    applicantName: { type: String, required: true },
    position: { type: String, required: true },
    status: { type: String, default: "Applied" },
    email: { type: String, required: true }
})
const Application = mongoose.model("Application", applicationSchema, "applications")
export default Application