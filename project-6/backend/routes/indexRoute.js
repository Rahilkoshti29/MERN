import express from "express"
import {
    dummy,
    addHostelStudent,
    getHostelStudents
} from "../controller/indexController.js"
const router = express.Router()
router.get("/", dummy)
router.post("/hostelstudents", addHostelStudent)
router.get("/hostelstudents", getHostelStudents)
export default router
