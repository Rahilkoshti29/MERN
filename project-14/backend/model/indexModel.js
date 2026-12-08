//schema
import mongoose from "mongoose"

const movieSchema = new mongoose.Schema({
    movieId : {type:String,required:true,unique:true},
    movieName : {type:String,required:true},
    moviePrice : {type:String,required:true},
    movieType : {type:String,required:true}
})

const Movie = mongoose.model("Movie",movieSchema)

export default Movie