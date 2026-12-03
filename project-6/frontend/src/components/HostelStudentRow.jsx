import React from "react";
const HostelStudentRow = ({ hostelStudent }) => {
  return (
    <tr>
      <td>{hostelStudent.name}</td>
      <td>{hostelStudent.roomNo}</td>
      <td>{hostelStudent.course}</td>
      <td>{hostelStudent.contact}</td>
    </tr>
  );
};
export default HostelStudentRow;
