import React, { useState, useEffect } from "react";
import axios from "axios";
import HostelStudentRow from "../components/HostelStudentRow";
const ViewHostelStudentsPage = () => {
  const [hostelStudents, setHostelStudents] = useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => {
    axios
      .get("http://localhost:3000/hostelstudents")
      .then((res) => setHostelStudents(res.data))
      .catch((error) => console.log(error));
  }, []);
  const visibleHostelStudents = hostelStudents.filter((hostelStudent) =>
    String(hostelStudent.roomNo).includes(search),
  );
  return (
    <div>
      <h2>All Hostel Students</h2>
      <input
        type="search"
        placeholder="Search by room number..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="form-control mb-3"
      />
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Room No</th>
            <th>Course</th>
            <th>Contact</th>
          </tr>
        </thead>
        <tbody>
          {visibleHostelStudents.length > 0 ? (
            visibleHostelStudents.map((hostelStudent) => (
              <HostelStudentRow
                key={hostelStudent._id}
                hostelStudent={hostelStudent}
              />
            ))
          ) : (
            <tr>
              <td colSpan="4">No students found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
export default ViewHostelStudentsPage;
