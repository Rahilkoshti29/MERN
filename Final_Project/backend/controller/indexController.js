import Book from "../model/indexModel.js"

const dummy = (req,res)=>{
    res.send("dummy api")
}

const addBook = async(req,res) => {
    try {
        const book = await Book.create(req.body)
        res.status(200).json(book)
    }
    catch(error){
        res.status(400).json({message: error.message})
    }
}

const viewBook = async(req,res) => {
    try {
        const books = await Book.find()
        res.status(200).json(books)
    }
    catch(error){
        res.status(400).json({message:error.message})
    }
}

const viewBookById = async(req,res) => {
    try {
        const books = await Book.findById(req.params.id)
        res.status(200).json(books)
    }
    catch(error){
        res.status(400).json({message:error.message})
    }
}

const updateBook = async(req,res) => {
    try {
        const books = await Book.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true})
        res.status(200).json(books)
    }
    catch(error){
        res.status(400).json({message:error.message})
    }
}
const deleteBook = async(req,res) => {
    try {
        const books = await Book.findByIdAndDelete(req.params.id)
        res.status(200).json(books)
    }
    catch(error){
        res.status(400).json({message:error.message})
    }
}

export {dummy,addBook,viewBook,viewBookById,updateBook,deleteBook}