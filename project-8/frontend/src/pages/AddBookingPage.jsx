import React, { useState } from "react";
import { useOutletContext } from "react-router";
import axios from "axios";

const emptyForm = {
  customerName: "",
  serviceType: "",
  date: "",
  amount: "",
};
const AddBookingPage = () => {
  const { bookings, setBookings } = useOutletContext();
  const [form, setForm] = useState(emptyForm);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  //  const handleSubmit = (e) => {
  //  e.preventDefault()
  //  // API-LATER: send the form data to the backend (POST) instead of using local state
  //  const newBooking = {
  //  ...form,
  //  amount: Number(form.amount),
  //  _id: Date.now().toString()
  //  }
  //  setBookings([...bookings, newBooking])
  //  alert("Booking added successfully")
  //  setForm(emptyForm)
  //  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const newBooking = {
      ...form,
      amount: Number(form.amount),
    };
    axios
      .post("http://localhost:3000/bookings", newBooking)
      .then(() => {
        alert("Booking added successfully");
        setForm(emptyForm);
      })
      .catch((error) => alert("Failed to add: " + error.message));
  };

  return (
    <div>
      <h2>Add Booking</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="customerName"
          placeholder="Customer Name"
          value={form.customerName}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <select
          name="serviceType"
          value={form.serviceType}
          onChange={handleChange}
          className="form-select mb-2"
          required
        >
          <option value="">Select Service Type</option>
          <option value="Wedding Shoot">Wedding Shoot</option>
          <option value="Portrait Shoot">Portrait Shoot</option>
          <option value="Product Shoot">Product Shoot</option>
          <option value="Event Coverage">Event Coverage</option>
        </select>
        <label className="form-label">Booking Date</label>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          min="0"
          value={form.amount}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <button type="submit" className="btn btn-primary">
          Add Booking
        </button>
      </form>
    </div>
  );
};
export default AddBookingPage;
