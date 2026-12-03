import express from "express"
import {
    dummy,
    addProperty,
    getProperties
} from "../controller/indexController.js"
const router = express.Router()
router.get("/", dummy)
router.post("/properties", addProperty)
router.get("/properties", getProperties)
export default router