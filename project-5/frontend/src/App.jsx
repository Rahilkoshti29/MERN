import { useState } from "react";
import { Outlet } from "react-router";
import MyNavbar from "./components/MyNavbar";
function App() {
  // API-LATER: this sample data is replaced by data fetched from the backend
  const [drivers, setDrivers] = useState([
    {
      _id: "1",
      name: "Ravi Kumar",
      licenseNumber: "GJ01-2020-123456",
      experienceYears: 5,
      contact: "9876543210",
    },
    {
      _id: "2",
      name: "Suresh Patel",
      licenseNumber: "GJ05-2018-654321",
      experienceYears: 8,
      contact: "9123456780",
    },
  ]);
  return (
    <>
      <MyNavbar />
      <div className="container mt-5">
        <Outlet context={{ drivers, setDrivers }} />
      </div>
    </>
  );
}
export default App;
