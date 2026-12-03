import { useState } from "react";
import { Outlet } from "react-router";
import MyNavbar from "./components/MyNavbar";
function App() {
  // API-LATER: this sample data is replaced by data fetched from the backend
  const [menuItems, setMenuItems] = useState([
    {
      _id: "1",
      itemName: "Margherita Pizza",
      category: "Pizza",
      price: 250,
      availability: true,
    },
    {
      _id: "2",
      itemName: "Veg Burger",
      category: "Burger",
      price: 120,
      availability: true,
    },
    {
      _id: "3",
      itemName: "Cold Coffee",
      category: "Drinks",
      price: 90,
      availability: false,
    },
  ]);
  return (
    <>
      <MyNavbar />
      <div className="container mt-5">
        <Outlet context={{ menuItems, setMenuItems }} />
      </div>
    </>
  );
}
export default App;
