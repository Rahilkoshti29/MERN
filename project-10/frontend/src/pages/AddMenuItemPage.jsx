import React, { useState } from "react";
import { useOutletContext } from "react-router";
import axios from "axios";

const emptyForm = {
  itemName: "",
  category: "",
  price: "",
  availability: "true",
};
const AddMenuItemPage = () => {
  const { menuItems, setMenuItems } = useOutletContext();
  const [form, setForm] = useState(emptyForm);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  //  const handleSubmit = (e) => {
  //  e.preventDefault()
  //  // API-LATER: send the form data to the backend (POST) instead of using local state
  //  const newMenuItem = {
  //  ...form,
  //  price: Number(form.price),
  //  availability: form.availability === "true",
  //  _id: Date.now().toString()
  //  }
  //  setMenuItems([...menuItems, newMenuItem])
  //  alert("Menu item added successfully")
  //  setForm(emptyForm)
  //  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMenuItem = {
      ...form,
      price: Number(form.price),
      availability: form.availability === "true",
    };
    axios
      .post("http://localhost:3000/menuitems", newMenuItem)
      .then(() => {
        alert("Menu item added successfully");
        setForm(emptyForm);
      })
      .catch((error) => alert("Failed to add: " + error.message));
  };

  return (
    <div>
      <h2>Add Menu Item</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="itemName"
          placeholder="Item Name"
          value={form.itemName}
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
          <option value="Pizza">Pizza</option>
          <option value="Burger">Burger</option>
          <option value="Drinks">Drinks</option>
          <option value="Dessert">Dessert</option>
        </select>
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
          name="availability"
          value={form.availability}
          onChange={handleChange}
          className="form-select mb-2"
        >
          <option value="true">Available</option>
          <option value="false">Not Available</option>
        </select>
        <button type="submit" className="btn btn-primary">
          Add Menu Item
        </button>
      </form>
    </div>
  );
};
export default AddMenuItemPage;
