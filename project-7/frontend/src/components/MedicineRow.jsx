import React from "react";
const MedicineRow = ({ medicine }) => {
  return (
    <tr>
      <td>{medicine.name}</td>
      <td>{medicine.type}</td>
      <td>{medicine.stock}</td>
      <td>{medicine.price}</td>
    </tr>
  );
};
export default MedicineRow;
