import { useState } from "react";
import { Outlet } from "react-router";
import MyNavbar from "./components/MyNavbar";
function App() {
  // API-LATER: this sample data is replaced by data fetched from the backend
  const [applications, setApplications] = useState([
    {
      _id: "1",
      applicantName: "Sneha Joshi",
      position: "MERN Developer",
      status: "Applied",
      email: "sneha@gmail.com",
    },
    {
      _id: "2",
      applicantName: "Rohan Mehta",
      position: "UI Designer",
      status: "Shortlisted",
      email: "rohan@gmail.com",
    },
  ]);
  return (
    <>
      <MyNavbar />
      <div className="container mt-5">
        <Outlet context={{ applications, setApplications }} />
      </div>
    </>
  );
}
export default App;
