import React, { useState, useEffect } from "react";
import axios from "axios";
import RoomRow from "../components/RoomRow";
const ViewRoomsPage = () => {
  const [rooms, setRooms] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  useEffect(() => {
    axios
      .get("http://localhost:3000/rooms")
      .then((res) => setRooms(res.data))
      .catch((error) => console.log(error));
  }, []);
  const visibleRooms = rooms.filter(
    (room) => statusFilter === "All" || room.status === statusFilter,
  );
  const handleBook = (id) => {
    axios
      .put("http://localhost:3000/rooms/" + id + "/book")
      .then((res) =>
        setRooms(rooms.map((item) => (item._id === id ? res.data : item))),
      )
      .catch((error) => console.log(error));
  };
  return (
    <div>
      <h2>All Rooms</h2>
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="form-select mb-3 w-auto d-inline-block me-2"
      >
        <option value="All">All Rooms</option>
        <option value="Available">Available</option>
        <option value="Booked">Booked</option>
      </select>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Room Type</th>
            <th>Price Per Night</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {visibleRooms.length > 0 ? (
            visibleRooms.map((room) => (
              <RoomRow key={room._id} room={room} onBook={handleBook} />
            ))
          ) : (
            <tr>
              <td colSpan="4">No rooms found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
export default ViewRoomsPage;
