import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-danger">
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold">
          BookMyShow
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
