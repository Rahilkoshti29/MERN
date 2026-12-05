import React from "react"
import { NavLink } from "react-router" //add

const MyNavbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          Course Management
        </NavLink>
        <div className="navbar-nav">
          <NavLink className="nav-link" to="/">
            Home
          </NavLink>
          <NavLink className="nav-link" to="/add">
            Add Course
          </NavLink>
          <NavLink className="nav-link" to="/view">
            View Courses
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default MyNavbar;
