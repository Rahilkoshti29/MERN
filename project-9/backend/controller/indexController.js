import Property from "../model/indexModel.js"
export const dummy = (req, res) => {
    res.send("API is working")
}
export const addProperty = async (req, res) => {
    try {
        const property = await Property.create(req.body)
        res.status(201).json(property)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}
export const getProperties = async (req, res) => {
    try {
        const properties = await Property.find()
        res.status(200).json(properties)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
