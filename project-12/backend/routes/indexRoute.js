import express from "express"
import {
  addCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
} from "../controller/indexController.js"

const router = express.Router()

router.post("/courses", addCourse) //add
router.get("/courses", getCourses) //add
router.get("/courses/:id", getCourseById) //add
router.put("/courses/:id", updateCourse)  //add
router.delete("/courses/:id", deleteCourse) //add

export default router
