// import React, { useState } from 'react'
// import { useOutletContext } from 'react-router'
// import MedicineRow from '../components/MedicineRow'
// const ViewMedicinesPage = () => {
//  const { medicines } = useOutletContext()
//  const [sortOrder, setSortOrder] = useState("")
//  const visibleMedicines = [...medicines]
//  .sort((a, b) => {
//  if (sortOrder === "low") return a.price - b.price
//  if (sortOrder === "high") return b.price - a.price
//  return 0
//  })
//  return (
//  <div>
//  <h2>All Medicines</h2>
//  <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}
//  className="form-select mb-3 w-auto d-inline-block">
//  <option value="">Sort by price</option>
//  <option value="low">Low to High</option>
//  <option value="high">High to Low</option>
//  </select>
//  <table border="1" cellPadding="10">
//  <thead>
//  <tr>
//  <th>Name</th>
//  <th>Type</th>
//  <th>Stock</th>
//  <th>Price</th>
//  </tr>
//  </thead>
//  <tbody>
//  {visibleMedicines.length > 0 ? (
//  visibleMedicines.map((medicine) => (
//  <MedicineRow key={medicine._id} medicine={medicine} />
//  ))
//  ) : (
//  <tr>
//  <td colSpan="4">No medicines found</td>
//  </tr>
//  )}
//  </tbody>
//  </table>
//  </div>
//  )
// }
// export default ViewMedicinesPage
import React, { useState, useEffect } from "react";
import axios from "axios";
import MedicineRow from "../components/MedicineRow";
const ViewMedicinesPage = () => {
  const [medicines, setMedicines] = useState([]);
  const [sortOrder, setSortOrder] = useState("");
  useEffect(() => {
    axios
      .get("http://localhost:3000/medicines")
      .then((res) => setMedicines(res.data))
      .catch((error) => console.log(error));
  }, []);
  const visibleMedicines = [...medicines].sort((a, b) => {
    if (sortOrder === "low") return a.price - b.price;
    if (sortOrder === "high") return b.price - a.price;
    return 0;
  });
  return (
    <div>
      <h2>All Medicines</h2>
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
            <th>Name</th>
            <th>Type</th>
            <th>Stock</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {visibleMedicines.length > 0 ? (
            visibleMedicines.map((medicine) => (
              <MedicineRow key={medicine._id} medicine={medicine} />
            ))
          ) : (
            <tr>
              <td colSpan="4">No medicines found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
export default ViewMedicinesPage;
