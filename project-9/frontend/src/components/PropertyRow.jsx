import React from "react";
const PropertyRow = ({ property }) => {
  return (
    <tr>
      <td>{property.title}</td>
      <td>{property.location}</td>
      <td>{property.price}</td>
      <td>{property.propertyType}</td>
    </tr>
  );
};
export default PropertyRow;
