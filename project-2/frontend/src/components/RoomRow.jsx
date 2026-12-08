import React from "react";
const RoomRow = ({ room, onBook }) => {
  return (
    <tr>
      <td>{room.roomType}</td>
      <td>{room.pricePerNight}</td>
      <td>{room.status}</td>
      <td>
        {room.status === "Available" ? (
          <button
            className="btn btn-success btn-sm"
            onClick={() => onBook(room._id)}
          >
            Book
          </button>
        ) : (
          "-"
        )}
      </td>
    </tr>
  );
};
export default RoomRow;
