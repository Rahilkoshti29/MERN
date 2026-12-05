// whole add
import React, { useState } from "react"
import { useNavigate } from "react-router"
import axios from "axios"

const emptyForm = {
  courseId: "",
  courseName: "",
  instructor: "",
  duration: "",
  fees: "",
}

const AddCoursePage = () => {
  const [form, setForm] = useState(emptyForm)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // if any integer value is in database then use this

  // const handleSubmit = (e) => {
  //   e.preventDefault()

  //   const newCourse = {
  //     ...form,
  //     fees: Number(form.fees),
  //   }

  //   axios.post("http://localhost:3000/courses", newCourse)
  //     .then(() => {
  //       navigate("/view");
  //     })
  //     .catch((error) => console.log(error));
  // }


  const handleSubmit = (e) => {
    e.preventDefault()

    axios.post("http://localhost:3000/courses", form)
      .then(() => {
        navigate("/view");
      })
      .catch((error) => console.log(error))
  }

  return (
    <div>
      <h2>Add Course</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" name="courseId" placeholder="Course ID"
          value={form.courseId} onChange={handleChange}
          className="form-control mb-2" required />

        <input type="text" name="courseName" placeholder="Course Name"
          value={form.courseName} onChange={handleChange}
          className="form-control mb-2" required />

        <input type="text" name="instructor" placeholder="Instructor"
          value={form.instructor} onChange={handleChange}
          className="form-control mb-2" required />

        <input type="text" name="duration" placeholder="Duration"
          value={form.duration} onChange={handleChange}
          className="form-control mb-2" required />

        {/* <input type="text" name="fees" placeholder="Fees"
          value={form.fees} onChange={handleChange}
          className="form-control mb-2" required /> */}
        <input type="number" name="fees" placeholder="Fees"
        value={form.fees} onChange={handleChange}
        className="form-control mb-2" required />
          

        <button type="submit" className="btn btn-primary">
          Add Course
        </button>
      </form>
    </div>
  )
}

export default AddCoursePage;
