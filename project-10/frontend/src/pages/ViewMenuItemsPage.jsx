import React, { useState, useEffect } from "react";
import axios from "axios";
import MenuItemRow from "../components/MenuItemRow";
const ViewMenuItemsPage = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("All");
  useEffect(() => {
    axios
      .get("http://localhost:3000/menuitems")
      .then((res) => setMenuItems(res.data))
      .catch((error) => console.log(error));
  }, []);
  const visibleMenuItems = menuItems.filter(
    (menuItem) =>
      categoryFilter === "All" || menuItem.category === categoryFilter,
  );
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this menuItem?")) {
      axios
        .delete("http://localhost:3000/menuitems/" + id)
        .then(() => setMenuItems(menuItems.filter((item) => item._id !== id)))
        .catch((error) => console.log(error));
    }
  };
  return (
    <div>
      <h2>All Menu Items</h2>
      <select
        value={categoryFilter}
        onChange={(e) => setCategoryFilter(e.target.value)}
        className="form-select mb-3 w-auto d-inline-block me-2"
      >
        <option value="All">All Categories</option>
        <option value="Pizza">Pizza</option>
        <option value="Burger">Burger</option>
        <option value="Drinks">Drinks</option>
        <option value="Dessert">Dessert</option>
      </select>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Item Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Availability</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {visibleMenuItems.length > 0 ? (
            visibleMenuItems.map((menuItem) => (
              <MenuItemRow
                key={menuItem._id}
                menuItem={menuItem}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <tr>
              <td colSpan="5">No menu items found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
export default ViewMenuItemsPage;
