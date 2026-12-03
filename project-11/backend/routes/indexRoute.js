import express from "express"
import {
    dummy,
    addApplication,
    getApplications,
    updateStatus
} from "../controller/indexController.js"
const router = express.Router()
router.get("/", dummy)
router.post("/applications", addApplication)
router.get("/applications", getApplications)
router.put("/applications/:id", updateStatus)
export default router