import Movie from "../model/indexModel.js"

const dummy = (req,res)=>{
    res.send("dummy api")
}

const addMovie = async(req,res) => {
    try {
        const movie = await Movie.create(req.body)
        res.status(200).json(movie)
    }
    catch(error){
        res.status(400).json({message:error.message})
    }
}

const getMovie = async(req,res) => {
    try {
        const movie = await Movie.find()
        res.status(200).json(movie)
    }
    catch(error){
        res.status(400).json({message:error.message})
    }
}

const getMovieByID = async(req,res) => {
    try {
        const movie = await Movie.findById(req.params.id)
        res.status(200).json(movie)
    }
    catch(error){
        res.status(400).json({message:error.message})
    }
}

const updateMovie = async(req,res) => {
    try {
        const movie = await Movie.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true})
        res.status(200).json(movie)
    }
    catch(error){
        res.status(400).json({message:error.message})
    }
}

const deleteMovie = async(req,res) => {
    try {
        const movie = await Movie.findByIdAndDelete(req.params.id)
        res.status(200).json(movie)
    }
    catch(error){
        res.status(400).json({message:error.message})
    }
}

export {dummy,addMovie,getMovie,getMovieByID,updateMovie,deleteMovie}