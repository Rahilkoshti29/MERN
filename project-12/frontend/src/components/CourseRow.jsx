// whole file add
import { useNavigate } from "react-router";

const CourseRow = ({ course,onDelete}) => {
  const navigate = useNavigate()
  return (
    <tr>
      <td>{course.courseId}</td>
      <td>{course.courseName}</td>
      <td>{course.instructor}</td>
      <td>{course.duration}</td>
      <td>{course.fees}</td>
      <td>
        <button
          className="btn btn-danger"
          onClick={() => onDelete(course._id)}
        >
          Delete
        </button>
      </td>
      <td>
        <button
          className="btn btn-warning"
          onClick={() => navigate("/edit/" + course._id)}
        >
          Update
        </button>
      </td>
    </tr>
  )
}

export default CourseRow
