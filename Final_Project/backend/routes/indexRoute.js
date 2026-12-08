import express from "express"
import { addBook, deleteBook, dummy, updateBook, viewBook, viewBookById} from "../controller/indexController.js"
const router =  express.Router()

router.get("/",dummy)
router.post("/books/",addBook)
router.get("/books/",viewBook)
router.get("/books/:id",viewBookById)
router.put("/books/:id",updateBook)
router.delete("/books/:id",deleteBook)

export default router