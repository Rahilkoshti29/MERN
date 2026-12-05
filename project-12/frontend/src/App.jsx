import { useState } from "react"; //add
import { Outlet } from "react-router";  //add
import MyNavbar from "./components/MyNavbar";

function App() {
  const [courses, setCourses] = useState([]);   //add

  return (
    <>
      <MyNavbar />

      <div className="container mt-5">
        <Outlet context={{ courses, setCourses }} />  //add
      </div>
    </>
  );
}

export default App;
