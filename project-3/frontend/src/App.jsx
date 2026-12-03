import { useState } from "react";
import { Outlet } from "react-router";
import MyNavbar from "./components/MyNavbar";
function App() {
  // API-LATER: this sample data is replaced by data fetched from the backend
  const [members, setMembers] = useState([
    {
      _id: "1",
      fullName: "Amit Patel",
      membershipType: "Gold",
      joinDate: "2026-08-01",
    },
    {
      _id: "2",
      fullName: "Neha Shah",
      membershipType: "Silver",
      joinDate: "2026-09-15",
    },
  ]);
  return (
    <>
      <MyNavbar />
      <div className="container mt-5">
        <Outlet context={{ members, setMembers }} />
      </div>
    </>
  );
}
export default App;
