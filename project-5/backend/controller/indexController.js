import Driver from "../model/indexModel.js"
export const dummy = (req, res) => {
    res.send("API is working")
}
export const addDriver = async (req, res) => {
    try {
        const driver = await Driver.create(req.body)
        res.status(201).json(driver)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}
export const getDrivers = async (req, res) => {
    try {
        const drivers = await Driver.find()
        res.status(200).json(drivers)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
export const deleteDriver = async (req, res) => {
    try {
        const driver = await Driver.findByIdAndDelete(req.params.id)
        if (!driver) return res.status(404).json({ message: "Driver not found" })
        res.status(200).json({ message: "Driver deleted successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
