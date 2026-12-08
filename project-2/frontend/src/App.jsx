import { useState } from "react";
import { Outlet } from "react-router";
import MyNavbar from "./components/MyNavbar";
function App() {
  // API-LATER: this sample data is replaced by data fetched from the backend
  const [rooms, setRooms] = useState([
    { _id: "1", roomType: "Deluxe", pricePerNight: 3500, status: "Available" },
    { _id: "2", roomType: "Suite", pricePerNight: 6000, status: "Booked" },
    {
      _id: "3",
      roomType: "Standard",
      pricePerNight: 2000,
      status: "Available",
    },
  ]);
  return (
    <>
      <MyNavbar />
      <div className="container mt-5">
        <Outlet context={{ rooms, setRooms }} />
      </div>
    </>
  );
}
export default App;
