// whole file add
import React from "react";

const CourseRow = ({ course }) => {
  
  return (
    <tr>
      <td>{course.courseId}</td>
      <td>{course.courseName}</td>
      <td>{course.instructor}</td>
      <td>{course.duration}</td>
      <td>{course.fees}</td>
    </tr>
  );
};

export default CourseRow;
