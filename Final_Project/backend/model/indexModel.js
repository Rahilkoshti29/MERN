//schema
import mongoose from "mongoose"

const bookSchema = new mongoose.Schema({
    bookID: {type:String,required:true,unique:true},
    bookName : {type:String,required:true},
    bookAuthor : {type:String,required:true},
    bookPrice : {type:Number,required:true},
    bookType : {type:String,required:true}
})

const Book = mongoose.model("Book",bookSchema)
export default Book

