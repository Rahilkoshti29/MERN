import React from "react";
const MenuItemRow = ({ menuItem, onDelete }) => {
  return (
    <tr>
      <td>{menuItem.itemName}</td>
      <td>{menuItem.category}</td>
      <td>{menuItem.price}</td>
      <td>{menuItem.availability ? "Available" : "Not Available"}</td>
      <td>
        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(menuItem._id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
};
export default MenuItemRow;
