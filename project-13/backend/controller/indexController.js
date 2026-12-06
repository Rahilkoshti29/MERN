import Restaurant from "../model/indexModel.js"


const dummy = (req,res)=>{
    res.send("dummy api")
}

const addRestaurant = async(req,res) => {
    try {
    const restaurant = await Restaurant.create(req.body)
    res.status(201).json(restaurant)
    }
    catch(error){
        res.status(400).json({message:error.message})
    }
}

const getRestaurant = async(req,res) => {
    try {
    const restaurants = await Restaurant.find()
    res.status(200).json(restaurants)
    }
    catch(error){
        res.status(400).json({message:error.message})
    }
}

const getByIdRestaurant = async (req,res) => {
    try {
    const restaurant = await Restaurant.findById(req.params.id)
    res.status(200).json(restaurant)
    }
    catch(error){
        res.status(400).json({message:error.message})
    }
}

const updateRestaurant = async (req,res) => {
    try {
    const restaurant = await Restaurant.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true})
    res.status(200).json(restaurant)
    }
    catch(error){
        res.status(400).json({message:error.message})
    }
}

const deleteRestaurant = async(req,res) => {
    try {
    const restaurant = await Restaurant.findByIdAndDelete(req.params.id)
    res.status(200).json(restaurant)
    }
    catch(error){
        res.status(400).json({message:error.message})
    }
}

export {dummy,addRestaurant,getRestaurant,getByIdRestaurant,updateRestaurant,deleteRestaurant}