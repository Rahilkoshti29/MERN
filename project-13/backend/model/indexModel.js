//schema
import mongoose from "mongoose"

const RestaurantSchema = new mongoose.Schema({
    resId : {type:String,required:true,unique:true},
    resName : {type:String,required:true},
    restype : {type:String,required:true},
    resFood : {type:String,required:true},
    resPrice : {type:String,required:true}
})

const Restaurant = mongoose.model("Restaurant",RestaurantSchema)

export default Restaurant