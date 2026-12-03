// import React from 'react'
// import { useOutletContext } from 'react-router'
// import BookingRow from '../components/BookingRow'
// const ViewBookingsPage = () => {
//  const { bookings, setBookings } = useOutletContext()
//  const handleDelete = (id) => {
//  // API-LATER: call the DELETE API here, then update the list
//  if (window.confirm("Are you sure you want to delete this booking?")) {
//  setBookings(bookings.filter((item) => item._id !== id))
//  }
//  }
//  return (
//  <div>
//  <h2>All Bookings</h2>
//  <table border="1" cellPadding="10">
//  <thead>
//  <tr>
//  <th>Customer Name</th>
//  <th>Service Type</th>
//  <th>Date</th>
//  <th>Amount</th>
//  <th>Action</th>
//  </tr>
//  </thead>
//  <tbody>
//  {bookings.length > 0 ? (
//  bookings.map((booking) => (
//  <BookingRow key={booking._id} booking={booking} onDelete={handleDelete} />
//  ))
//  ) : (
//  <tr>
//  <td colSpan="5">No bookings found</td>
//  </tr>
//  )}
//  </tbody>
//  </table>
//  </div>
//  )
//  }
// export default ViewBookingsPage
import React, { useState, useEffect } from "react";
import axios from "axios";
import BookingRow from "../components/BookingRow";
const ViewBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:3000/bookings")
      .then((res) => setBookings(res.data))
      .catch((error) => console.log(error));
  }, []);
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      axios
        .delete("http://localhost:3000/bookings/" + id)
        .then(() => setBookings(bookings.filter((item) => item._id !== id)))
        .catch((error) => console.log(error));
    }
  };
  return (
    <div>
      <h2>All Bookings</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Customer Name</th>
            <th>Service Type</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {bookings.length > 0 ? (
            bookings.map((booking) => (
              <BookingRow
                key={booking._id}
                booking={booking}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <tr>
              <td colSpan="5">No bookings found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
export default ViewBookingsPage;
