import React, { useState } from "react";
import { useOutletContext } from "react-router";
import axios from "axios";

const emptyForm = {
  applicantName: "",
  position: "",
  status: "Applied",
  email: "",
};
const AddApplicationPage = () => {
  const { applications, setApplications } = useOutletContext();
  const [form, setForm] = useState(emptyForm);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  //  const handleSubmit = (e) => {
  //  e.preventDefault()
  //  // API-LATER: send the form data to the backend (POST) instead of using local state
  //  const newApplication = { ...form, _id: Date.now().toString() }
  //  setApplications([...applications, newApplication])
  //  alert("Application added successfully")
  //  setForm(emptyForm)
  //  }

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:3000/applications", form)
      .then(() => {
        alert("Application added successfully");
        setForm(emptyForm);
      })
      .catch((error) => alert("Failed to add: " + error.message));
  };
  return (
    <div>
      <h2>Add Application</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="applicantName"
          placeholder="Applicant Name"
          value={form.applicantName}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="text"
          name="position"
          placeholder="Position"
          value={form.position}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="form-select mb-2"
          required
        >
          <option value="">Select Status</option>
          <option value="Applied">Applied</option>
          <option value="Shortlisted">Shortlisted</option>
          <option value="Interviewed">Interviewed</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <button type="submit" className="btn btn-primary">
          Add Application
        </button>
      </form>
    </div>
  );
};
export default AddApplicationPage;
