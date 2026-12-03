import Medicine from "../model/indexModel.js"
export const dummy = (req, res) => {
    res.send("API is working")
}
export const addMedicine = async (req, res) => {
    try {
        const medicine = await Medicine.create(req.body)
        res.status(201).json(medicine)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}
export const getMedicines = async (req, res) => {
    try {
        const medicines = await Medicine.find()
        res.status(200).json(medicines)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}