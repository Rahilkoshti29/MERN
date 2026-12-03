import React, { useState } from "react";
import { useOutletContext } from "react-router";
import axios from "axios";
const emptyForm = {
  title: "",
  location: "",
  price: "",
  propertyType: "",
};
const AddPropertyPage = () => {
  const { properties, setProperties } = useOutletContext();
  const [form, setForm] = useState(emptyForm);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  //  const handleSubmit = (e) => {
  //  e.preventDefault()
  //  // API-LATER: send the form data to the backend (POST) instead of using local state
  //  const newProperty = {
  //  ...form,
  //  price: Number(form.price),
  //  _id: Date.now().toString()
  //  }
  //  setProperties([...properties, newProperty])
  //  alert("Property added successfully")
  //  setForm(emptyForm)
  //  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProperty = {
      ...form,
      price: Number(form.price),
    };
    axios
      .post("http://localhost:3000/properties", newProperty)
      .then(() => {
        alert("Property added successfully");
        setForm(emptyForm);
      })
      .catch((error) => alert("Failed to add: " + error.message));
  };

  return (
    <div>
      <h2>Add Property</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          min="0"
          value={form.price}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <select
          name="propertyType"
          value={form.propertyType}
          onChange={handleChange}
          className="form-select mb-2"
          required
        >
          <option value="">Select Property Type</option>
          <option value="Apartment">Apartment</option>
          <option value="House">House</option>
          <option value="Villa">Villa</option>
          <option value="Plot">Plot</option>
        </select>
        <button type="submit" className="btn btn-primary">
          Add Property
        </button>
      </form>
    </div>
  );
};
export default AddPropertyPage;
