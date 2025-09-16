import React from 'react';
import {Link} from "react-router-dom"
const Navbar = () => {
  return (
    <nav className="navbar fixed-navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <a className="navbar-brand" href="/">
          NewsApp
        </a>
      </div>
    </nav>
  );
};

export default Navbar;