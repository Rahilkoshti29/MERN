import { useState } from "react";
import { Outlet } from "react-router";
import MyNavbar from "./components/MyNavbar";
function App() {
  // API-LATER: this sample data is replaced by data fetched from the backend
  const [hostelStudents, setHostelStudents] = useState([
    {
      _id: "1",
      name: "Karan Mehta",
      roomNo: "204",
      course: "MSc IT",
      contact: "9876543210",
    },
    {
      _id: "2",
      name: "Dev Shah",
      roomNo: "101",
      course: "BCA",
      contact: "9123456780",
    },
    {
      _id: "3",
      name: "Raj Patel",
      roomNo: "204",
      course: "MBA",
      contact: "9000011111",
    },
  ]);
  return (
    <>
      <MyNavbar />
      <div className="container mt-5">
        <Outlet context={{ hostelStudents, setHostelStudents }} />
      </div>
    </>
  );
}
export default App;
