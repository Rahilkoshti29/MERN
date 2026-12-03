import HostelStudent from "../model/indexModel.js"
export const dummy = (req, res) => {
    res.send("API is working")
}
export const addHostelStudent = async (req, res) => {
    try {
        const hostelStudent = await HostelStudent.create(req.body)
        res.status(201).json(hostelStudent)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}
export const getHostelStudents = async (req, res) => {
    try {
        const hostelStudents = await HostelStudent.find()
        res.status(200).json(hostelStudents)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
