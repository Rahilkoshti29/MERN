import { useState } from "react";
import { Outlet } from "react-router";
import MyNavbar from "./components/MyNavbar";
function App() {
  // API-LATER: this sample data is replaced by data fetched from the backend
  const [properties, setProperties] = useState([
    {
      _id: "1",
      title: "2BHK Flat",
      location: "Ahmedabad",
      price: 4500000,
      propertyType: "Apartment",
    },
    {
      _id: "2",
      title: "Garden Villa",
      location: "Surat",
      price: 9000000,
      propertyType: "Villa",
    },
    {
      _id: "3",
      title: "Corner Plot",
      location: "Vadodara",
      price: 2500000,
      propertyType: "Plot",
    },
  ]);
  return (
    <>
      <MyNavbar />
      <div className="container mt-5">
        <Outlet context={{ properties, setProperties }} />
      </div>
    </>
  );
}
export default App;
