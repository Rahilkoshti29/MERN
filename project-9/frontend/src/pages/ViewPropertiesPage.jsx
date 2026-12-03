// import React, { useState } from 'react'
// import { useOutletContext } from 'react-router'
// import PropertyRow from '../components/PropertyRow'
// const ViewPropertiesPage = () => {
//  const { properties } = useOutletContext()
//  const [typeFilter, setTypeFilter] = useState("All")
//  const [sortOrder, setSortOrder] = useState("")
//  const visibleProperties = properties
//  .filter((property) => typeFilter === "All" || property.propertyType === typeFilter)
//  .sort((a, b) => {
//  if (sortOrder === "low") return a.price - b.price
//  if (sortOrder === "high") return b.price - a.price
//  return 0
//  })
//  return (
//  <div>
//  <h2>All Properties</h2>
//  <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}
//  className="form-select mb-3 w-auto d-inline-block me-2">
//  <option value="All">All Types</option>
//  <option value="Apartment">Apartment</option>
//  <option value="House">House</option>
//  <option value="Villa">Villa</option>
//  <option value="Plot">Plot</option>
//  </select>
//  <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}
//  className="form-select mb-3 w-auto d-inline-block">
//  <option value="">Sort by price</option>
//  <option value="low">Low to High</option>
//  <option value="high">High to Low</option>
//  </select>
//  <table border="1" cellPadding="10">
//  <thead>
//  <tr>
//  <th>Title</th>
//  <th>Location</th>
//  <th>Price</th>
//  <th>Type</th>
//  </tr>
//  </thead>
//  <tbody>
//  {visibleProperties.length > 0 ? (
//  visibleProperties.map((property) => (
//  <PropertyRow key={property._id} property={property} />
//  ))
//  ) : (
//  <tr>
//  <td colSpan="4">No properties found</td>
//  </tr>
//  )}
//  </tbody>
//  </table>
//  </div>
//  )
// }
// export default ViewPropertiesPage
import React, { useState, useEffect } from "react";
import axios from "axios";
import PropertyRow from "../components/PropertyRow";
const ViewPropertiesPage = () => {
  const [properties, setProperties] = useState([]);
  const [typeFilter, setTypeFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("");
  useEffect(() => {
    axios
      .get("http://localhost:3000/properties")
      .then((res) => setProperties(res.data))
      .catch((error) => console.log(error));
  }, []);
  const visibleProperties = properties
    .filter(
      (property) =>
        typeFilter === "All" || property.propertyType === typeFilter,
    )
    .sort((a, b) => {
      if (sortOrder === "low") return a.price - b.price;
      if (sortOrder === "high") return b.price - a.price;
      return 0;
    });
  return (
    <div>
      <h2>All Properties</h2>
      <select
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
        className="form-select mb-3 w-auto d-inline-block me-2"
      >
        <option value="All">All Types</option>
        <option value="Apartment">Apartment</option>
        <option value="House">House</option>
        <option value="Villa">Villa</option>
        <option value="Plot">Plot</option>
      </select>
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        className="form-select mb-3 w-auto d-inline-block"
      >
        <option value="">Sort by price</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Title</th>
            <th>Location</th>
            <th>Price</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {visibleProperties.length > 0 ? (
            visibleProperties.map((property) => (
              <PropertyRow key={property._id} property={property} />
            ))
          ) : (
            <tr>
              <td colSpan="4">No properties found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
export default ViewPropertiesPage;
