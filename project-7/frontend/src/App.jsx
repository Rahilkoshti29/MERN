import { useState } from "react";
import { Outlet } from "react-router";
import MyNavbar from "./components/MyNavbar";
function App() {
  // API-LATER: this sample data is replaced by data fetched from the backend
  const [medicines, setMedicines] = useState([
    { _id: "1", name: "Paracetamol", type: "Tablet", stock: 200, price: 25 },
    { _id: "2", name: "Cough Syrup", type: "Syrup", stock: 60, price: 90 },
    { _id: "3", name: "Vitamin C", type: "Tablet", stock: 150, price: 40 },
  ]);
  return (
    <>
      <MyNavbar />
      <div className="container mt-5">
        <Outlet context={{ medicines, setMedicines }} />
      </div>
    </>
  );
}
export default App;
