import React from 'react'
import { BsHouseDoor } from 'react-icons/bs'
import { NavLink } from 'react-router'

const MyNavbar = () => {
    return (
       <nav className="navbar navbar-expand navbar-dark bg-dark">
        <div className="container">
            <a className="navbar-brand" href = "/" >BookManagement</a>
            <div className="navbar-nav">
                <a className="nav-link" href = "/">Home</a>
                <a className="nav-link" href ="/add">Add</a>
                <a className="nav-link" href = "/view">View</a>
            </div>
        </div>
       </nav>
    )
}

export default MyNavbar
