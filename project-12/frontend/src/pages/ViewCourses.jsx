import React, { useState, useEffect } from 'react'
import axios from 'axios'
import CourseRow from '../components/CourseRow'

const ViewCourses = () => {

    const [courses, setCourses] = useState([])
    const [duration, setDuration] = useState("All")
    const [sort, setSort] = useState("")

    // Get Courses
    useEffect(() => {
        axios.get("http://localhost:3000/courses")
            .then((res) => setCourses(res.data))
            .catch((error) => console.log(error))
    }, [])

    // Delete Course
    const handleDelete = (id) => {
        axios.delete(`http://localhost:3000/courses/${id}`)
            .then(() => setCourses(courses.filter((course) => course._id !== id)))
            .catch((error) => console.log(error))
    }
    

    // Sort by Fees (For String field)
    // const sortedCourses = [...courses].sort((a, b) =>
    //     sort === ""
    //         ? 0
    //         : sort === "Low to High"
    //         ? Number(a.fees) - Number(b.fees)
    //         : Number(b.fees) - Number(a.fees)
    // )

    // For Number field, use this instead:
    // const sortedCourses = [...courses].sort((a, b) =>
    //     sort === ""
    //         ? 0
    //         : sort === "Low to High"
    //         ? a.fees - b.fees
    //         : b.fees - a.fees
    // )

    // Filter by Duration
    const filteredCourses = courses.filter((course) =>
        duration === "All" || course.duration === duration
    )

    // for both sort and filter
    const sortedCourses = [...filteredCourses].sort((a, b) =>
    sort === ""
        ? 0
        : sort === "Low to High"
        ? Number(a.fees) - Number(b.fees)
        : Number(b.fees) - Number(a.fees)
    )
    
    return (
        <div>
            <h2>All Courses</h2>

            {/* Filter Dropdown */}
            <select
                className="form-control mb-3"
                onChange={(e) => setDuration(e.target.value)}
            >
                <option value="All">All Durations</option>
                <option value="3 Months">3 Months</option>
                <option value="6 Months">6 Months</option>
                <option value="1 Year">1 Year</option>
            </select>

            {/* Sort Dropdown */}
            <select
                className="form-control mb-3"
                onChange={(e) => setSort(e.target.value)}
            >
                <option value="">Select Fees Order</option>
                <option value="Low to High">Low to High</option>
                <option value="High to Low">High to Low</option>
            </select>

            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Course ID</th>
                        <th>Course Name</th>
                        <th>Instructor</th>
                        <th>Duration</th>
                        <th>Fees</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {/* Normal View with delete */}
                    {/* {courses.length > 0 ? (
                        courses.map((course) => (
                            <CourseRow
                                key={course._id}
                                course={course}
                                onDelete={handleDelete}
                            />
                        ))
                    ) : (
                        <tr><td colSpan="6">No Courses Found</td></tr>
                    )} */}

                    {/* Filter View */}
                    {/* {filteredCourses.length > 0 ? (
                        filteredCourses.map((course) => (
                            <CourseRow
                                key={course._id}
                                course={course}
                                onDelete={handleDelete}
                            />
                        ))
                    ) : (
                        <tr><td colSpan="6">No Courses Found</td></tr>
                    )} */}

                    {/* Sort View */}
                    {sortedCourses.length > 0 ? (
                        sortedCourses.map((course) => (
                            <CourseRow
                                key={course._id}
                                course={course}
                                onDelete={handleDelete}
                            />
                        ))
                    ) : (
                        <tr><td colSpan="6">No Courses Found</td></tr>
                    )}

                </tbody>
            </table>
        </div>
    )
}

export default ViewCourses