import React, { useState } from "react";
import { useOutletContext } from "react-router";
import axios from "axios";

const emptyForm = {
  fullName: "",
  membershipType: "",
  joinDate: "",
};
const AddMemberPage = () => {
  const { members, setMembers } = useOutletContext();
  const [form, setForm] = useState(emptyForm);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  //  const handleSubmit = (e) => {
  //  e.preventDefault()
  //  // API-LATER: send the form data to the backend (POST) instead of using local state
  //  const newMember = { ...form, _id: Date.now().toString() }
  //  setMembers([...members, newMember])
  //  alert("Member registered successfully")
  //  setForm(emptyForm)
  //  }
  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:3000/members", form)
      .then(() => {
        alert("Member registered successfully");
        setForm(emptyForm);
      })
      .catch((error) => alert("Failed to add: " + error.message));
  };

  return (
    <div>
      <h2>Register Member</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <select
          name="membershipType"
          value={form.membershipType}
          onChange={handleChange}
          className="form-select mb-2"
          required
        >
          <option value="">Select Membership Type</option>
          <option value="Silver">Silver</option>
          <option value="Gold">Gold</option>
          <option value="Platinum">Platinum</option>
        </select>
        <label className="form-label">Join Date</label>
        <input
          type="date"
          name="joinDate"
          value={form.joinDate}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <button type="submit" className="btn btn-primary">
          Register Member
        </button>
      </form>
    </div>
  );
};
export default AddMemberPage;
