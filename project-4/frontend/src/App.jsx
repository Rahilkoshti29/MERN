import { useState } from "react";
import { Outlet } from "react-router";
import MyNavbar from "./components/MyNavbar";
function App() {
  // API-LATER: this sample data is replaced by data fetched from the backend
  const [teams, setTeams] = useState([
    //  {
    //  _id: "1",
    //  teamId: "T01",
    //  teamName: "Thunder Hawks",
    //  coach: "R. Sharma",
    //  category: "Senior",
    //  playersCount: 11
    //  },
    //  {
    //  _id: "2",
    //  teamId: "T02",
    //  teamName: "Young Lions",
    //  coach: "A. Khan",
    //  category: "Junior",
    //  playersCount: 9
    //  }
  ]);
  return (
    <>
      <MyNavbar />
      <div className="container mt-5">
        <Outlet context={{ teams, setTeams }} />
      </div>
    </>
  );
}
export default App;
