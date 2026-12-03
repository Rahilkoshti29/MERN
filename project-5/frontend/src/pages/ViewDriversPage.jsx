import React, { useState, useEffect } from "react";
import axios from "axios";
import DriverRow from "../components/DriverRow";
const ViewDriversPage = () => {
  const [drivers, setDrivers] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:3000/drivers")
      .then((res) => setDrivers(res.data))
      .catch((error) => console.log(error));
  }, []);
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this driver?")) {
      axios
        .delete("http://localhost:3000/drivers/" + id)
        .then(() => setDrivers(drivers.filter((item) => item._id !== id)))
        .catch((error) => console.log(error));
    }
  };
  return (
    <div>
      <h2>All Drivers</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>License Number</th>
            <th>Experience (years)</th>
            <th>Contact</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {drivers.length > 0 ? (
            drivers.map((driver) => (
              <DriverRow
                key={driver._id}
                driver={driver}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <tr>
              <td colSpan="5">No drivers found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
export default ViewDriversPage;
