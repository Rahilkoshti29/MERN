import React, { useState } from "react";
import { useOutletContext } from "react-router";
import axios from "axios";

const emptyForm = {
  name: "",
  roomNo: "",
  course: "",
  contact: "",
};
const AddHostelStudentPage = () => {
  const { hostelStudents, setHostelStudents } = useOutletContext();
  const [form, setForm] = useState(emptyForm);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  //  const handleSubmit = (e) => {
  //  e.preventDefault()
  //  // API-LATER: send the form data to the backend (POST) instead of using local state
  //  const newHostelStudent = { ...form, _id: Date.now().toString() }
  //  setHostelStudents([...hostelStudents, newHostelStudent])
  //  alert("Student added successfully")
  //  setForm(emptyForm)
  //  }

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:3000/hostelstudents", form)
      .then(() => {
        alert("Student added successfully");
        setForm(emptyForm);
      })
      .catch((error) => alert("Failed to add: " + error.message));
  };
  return (
    <div>
      <h2>Add Hostel Student</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="text"
          name="roomNo"
          placeholder="Room No"
          value={form.roomNo}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="text"
          name="course"
          placeholder="Course"
          value={form.course}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="text"
          name="contact"
          placeholder="Contact"
          value={form.contact}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <button type="submit" className="btn btn-primary">
          Add Hostel Student
        </button>
      </form>
    </div>
  );
};
export default AddHostelStudentPage;
