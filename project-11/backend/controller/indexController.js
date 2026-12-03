import Application from "../model/indexModel.js"
export const dummy = (req, res) => {
    res.send("API is working")
}
export const addApplication = async (req, res) => {
    try {
        const application = await Application.create(req.body)
        res.status(201).json(application)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}
export const getApplications = async (req, res) => {
    try {
        const applications = await Application.find()
        res.status(200).json(applications)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
export const updateStatus = async (req, res) => {
    try {
        const application = await Application.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true, runValidators: true }
        )
        if (!application) return res.status(404).json({ message: "Application not found" })
        res.status(200).json(application)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
