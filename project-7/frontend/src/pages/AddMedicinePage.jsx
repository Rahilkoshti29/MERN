import React, { useState } from "react";
import { useOutletContext } from "react-router";
import axios from "axios";

const emptyForm = {
  name: "",
  type: "",
  stock: "",
  price: "",
};
const AddMedicinePage = () => {
  const { medicines, setMedicines } = useOutletContext();
  const [form, setForm] = useState(emptyForm);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  //  const handleSubmit = (e) => {
  //  e.preventDefault()
  //  // API-LATER: send the form data to the backend (POST) instead of using local state
  //  const newMedicine = {
  //  ...form,
  //  stock: Number(form.stock),
  //  price: Number(form.price),
  //  _id: Date.now().toString()
  //  }
  //  setMedicines([...medicines, newMedicine])
  //  alert("Medicine added successfully")
  //  setForm(emptyForm)
  //  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMedicine = {
      ...form,
      stock: Number(form.stock),
      price: Number(form.price),
    };
    axios
      .post("http://localhost:3000/medicines", newMedicine)
      .then(() => {
        alert("Medicine added successfully");
        setForm(emptyForm);
      })
      .catch((error) => alert("Failed to add: " + error.message));
  };

  return (
    <div>
      <h2>Add Medicine</h2>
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
          name="type"
          placeholder="Type (Tablet / Syrup)"
          value={form.type}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="number"
          name="stock"
          placeholder="Stock"
          min="0"
          value={form.stock}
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
        <button type="submit" className="btn btn-primary">
          Add Medicine
        </button>
      </form>
    </div>
  );
};
export default AddMedicinePage;
