import React from "react";
const DriverRow = ({ driver, onDelete }) => {
  return (
    <tr>
      <td>{driver.name}</td>
      <td>{driver.licenseNumber}</td>
      <td>{driver.experienceYears}</td>
      <td>{driver.contact}</td>
      <td>
        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(driver._id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
};
export default DriverRow;
