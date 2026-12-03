import { useState } from "react";
import { Outlet } from "react-router";
import MyNavbar from "./components/MyNavbar";
function App() {
  // API-LATER: this sample data is replaced by data fetched from the backend
  const [bookings, setBookings] = useState([
    {
      _id: "1",
      customerName: "Neha Shah",
      serviceType: "Wedding Shoot",
      date: "2026-12-10",
      amount: 25000,
    },
    {
      _id: "2",
      customerName: "Arjun Rao",
      serviceType: "Portrait Shoot",
      date: "2026-11-30",
      amount: 5000,
    },
  ]);
  return (
    <>
      <MyNavbar />
      <div className="container mt-5">
        <Outlet context={{ bookings, setBookings }} />
      </div>
    </>
  );
}
export default App;
