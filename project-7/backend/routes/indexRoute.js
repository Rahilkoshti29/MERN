import express from "express"
import {
    dummy,
    addMedicine,
    getMedicines
} from "../controller/indexController.js"
const router = express.Router()
router.get("/", dummy)
router.post("/medicines", addMedicine)
router.get("/medicines", getMedicines)
export default router
