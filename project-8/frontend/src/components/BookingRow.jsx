import React from "react";
const BookingRow = ({ booking, onDelete }) => {
  return (
    <tr>
      <td>{booking.customerName}</td>
      <td>{booking.serviceType}</td>
      <td>{booking.date.slice(0, 10)}</td>
      <td>{booking.amount}</td>
      <td>
        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(booking._id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
};
export default BookingRow;
