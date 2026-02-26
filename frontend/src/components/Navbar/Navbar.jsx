import React from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">Chuks Kitchen</h2>

      <ul className="navbar-menu">
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/explore" className={({ isActive }) => isActive ? "active" : ""}>
            Explore
          </NavLink>
        </li>

        <li>
          <NavLink to="/cart" className={({ isActive }) => isActive ? "active" : ""}>
            My Orders
          </NavLink>
        </li>

        <li>
          <NavLink to="/account" className={({ isActive }) => isActive ? "active" : ""}>
            Account
          </NavLink>
        </li>
      </ul>

      <div className="navbar-right">
        <button className="btn">Login</button>
      </div>
    </nav>
  );
};

export default Navbar;