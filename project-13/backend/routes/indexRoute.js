import express from "express"
import { addRestaurant, deleteRestaurant, dummy, getByIdRestaurant, getRestaurant, updateRestaurant} from "../controller/indexController.js"
const router =  express.Router()

router.get("/",dummy)
router.post("/restaurant",addRestaurant)
router.get("/restaurant",getRestaurant)
router.get("/restaurant/:id",getByIdRestaurant)
router.put("/restaurant/:id",updateRestaurant)
router.delete("/restaurant/:id",deleteRestaurant)

export default router