// import React from "react"
// import { NavLink } from "react-router" //add

// const MyNavbar = () => {
//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
//       <div className="container">
//         <NavLink className="navbar-brand" to="/">
//           Course Management
//         </NavLink>
//         <div className="navbar-nav">
//           <NavLink className="nav-link" to="/">
//             Home
//           </NavLink>
//           <NavLink className="nav-link" to="/add">
//             Add Course
//           </NavLink>
//           <NavLink className="nav-link" to="/view">
//             View Courses
//           </NavLink>
//         </div>
//       </div>
//     </nav>
//   )
// }

// export default MyNavbar

//import React from "react"
// import { NavLink } from "react-router" //add

const MyNavbar = () => {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container">
      
      {/* instead of a tag use NavLink and replace href with to */}
        
        <a className="navbar-brand" href="/">Course Management</a>

        <div className="navbar-nav">
          <a className="nav-link" href="/">Home</a>
          <a className="nav-link" href="/add">Add Course</a>
          <a className="nav-link" href="/view">View Courses</a>
        </div>

      </div>
    </nav>
  )
}

export default MyNavbar