import mongoose from "mongoose"
const hostelStudentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    roomNo: { type: String, required: true },
    course: { type: String, required: true },
    contact: { type: String, required: true }
})
const HostelStudent = mongoose.model("HostelStudent", hostelStudentSchema, "hostelStudents")
export default HostelStudent
