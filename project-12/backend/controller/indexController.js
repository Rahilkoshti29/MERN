import Course from "../model/indexModel.js"

// 1. CREATE (POST /courses)
const addCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body)
    res.status(201).json(course) // 200
  } catch (error) {
    res.status(400).json({ message: error.message }) //400
  }
}

// 2. READ ALL (GET /courses)
const getCourses = async (req, res) => {
  try {
    const courses = await Course.find()
    res.status(200).json(courses)
  } catch (error) {
    res.status(500).json({ message: error.message }) //400
  }
}

// 3. READ ONE (GET /courses/:id)
const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
   // if (!course) return res.status(404).json({ message: "Course not found" }); // not jaruri
    res.status(200).json(course)
  } 
  catch (error) {
    res.status(500).json({ message: error.message }) //400
  }
}

// 4. UPDATE (PUT /courses/:id)
const updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
   // if (!course) return res.status(404).json({ message: "Course not found" });
    res.status(200).json(course)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// 5. DELETE (DELETE /courses/:id)
const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id)
    res.status(200).json(course)
    //  if (!course) return res.status(404).json({ message: "Course not found" });
   // res.status(200).json({ message: "Course deleted successfully" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export {
  addCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
}
