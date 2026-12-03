import MenuItem from "../model/indexModel.js"
export const dummy = (req, res) => {
    res.send("API is working")
}
export const addMenuItem = async (req, res) => {
    try {
        const menuItem = await MenuItem.create(req.body)
        res.status(201).json(menuItem)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}
export const getMenuItems = async (req, res) => {
    try {
        const menuItems = await MenuItem.find()
        res.status(200).json(menuItems)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
export const deleteMenuItem = async (req, res) => {
    try {
        const menuItem = await MenuItem.findByIdAndDelete(req.params.id)
        if (!menuItem) return res.status(404).json({ message: "MenuItem not found" })
        res.status(200).json({ message: "MenuItem deleted successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}