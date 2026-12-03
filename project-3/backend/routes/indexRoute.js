import express from "express"
import {
    dummy,
    addMember,
    getMembers,
    deleteMember
} from "../controller/indexController.js"
const router = express.Router()
router.get("/", dummy)
router.post("/members", addMember)
router.get("/members", getMembers)
router.delete("/members/:id", deleteMember)
export default router