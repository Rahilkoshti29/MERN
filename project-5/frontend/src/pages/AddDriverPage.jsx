import React, { useState } from "react";
import { useOutletContext } from "react-router";
import axios from "axios";

const emptyForm = {
  name: "",
  licenseNumber: "",
  experienceYears: "",
  contact: "",
};
const AddDriverPage = () => {
  const { drivers, setDrivers } = useOutletContext();
  const [form, setForm] = useState(emptyForm);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  //  const handleSubmit = (e) => {
  //  e.preventDefault()
  //  // API-LATER: send the form data to the backend (POST) instead of using local state
  //  const newDriver = {
  //  ...form,
  //  experienceYears: Number(form.experienceYears),
  //  _id: Date.now().toString()
  //  }
  //  setDrivers([...drivers, newDriver])
  //  alert("Driver registered successfully")
  //  setForm(emptyForm)
  //  }
  const handleSubmit = (e) => {
    e.preventDefault();
    const newDriver = {
      ...form,
      experienceYears: Number(form.experienceYears),
    };
    axios
      .post("http://localhost:3000/drivers", newDriver)
      .then(() => {
        alert("Driver registered successfully");
        setForm(emptyForm);
      })
      .catch((error) => alert("Failed to add: " + error.message));
  };

  return (
    <div>
      <h2>Register Driver</h2>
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
          name="licenseNumber"
          placeholder="License Number"
          value={form.licenseNumber}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="number"
          name="experienceYears"
          placeholder="Experience (years)"
          min="0"
          value={form.experienceYears}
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
          Register Driver
        </button>
      </form>
    </div>
  );
};
export default AddDriverPage;
