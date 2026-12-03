import React, { useState } from "react";
import { useOutletContext } from "react-router";
import axios from "axios";

const emptyForm = {
  teamId: "",
  teamName: "",
  coach: "",
  category: "",
  playersCount: "",
};
// const AddTeamPage = () => {
//  const { teams, setTeams } = useOutletContext()
//  const [form, setForm] = useState(emptyForm)
//  const handleChange = (e) => {
//  setForm({ ...form, [e.target.name]: e.target.value })
//  }
//  const handleSubmit = (e) => {
//  e.preventDefault()
//  // API-LATER: send the form data to the backend (POST) instead of using local state
//  const newTeam = {
//  ...form,
//  playersCount: Number(form.playersCount),
//  _id: Date.now().toString()
//  }
//  setTeams([...teams, newTeam])
//  alert("Team registered successfully")
//  setForm(emptyForm)
//  }
const AddTeamPage = () => {
  const [form, setForm] = useState(emptyForm);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTeam = {
      ...form,
      playersCount: Number(form.playersCount),
    };
    axios
      .post("http://localhost:3000/teams", newTeam)
      .then(() => {
        alert("Team registered successfully");
        setForm(emptyForm);
      })
      .catch((error) => alert("Failed to add: " + error.message));
  };

  return (
    <div>
      <h2>Register Team</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="teamId"
          placeholder="Team ID"
          value={form.teamId}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="text"
          name="teamName"
          placeholder="Team Name"
          value={form.teamName}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="text"
          name="coach"
          placeholder="Coach"
          value={form.coach}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="form-select mb-2"
          required
        >
          <option value="">Select Category</option>
          <option value="Junior">Junior</option>
          <option value="Senior">Senior</option>
        </select>
        <input
          type="number"
          name="playersCount"
          placeholder="Players Count"
          min="0"
          value={form.playersCount}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <button type="submit" className="btn btn-primary">
          Register Team
        </button>
      </form>
    </div>
  );
};
export default AddTeamPage;
