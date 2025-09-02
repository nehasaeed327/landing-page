// src/components/Navbar.js
import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar bg-dark navbar-expand-lg" data-bs-theme="dark">
      <div className="container-fluid">
        <a className="navbar-brand w-50" href="#">
          <img src="img/logo.png" alt="Logo" width="30" height="24" />
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="w-100 justify-content-between collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav justify-content-center mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" href="#">Features</a>
            </li>
            <li className="nav-item">
              <a className="nav-link active" href="#">Pricing & plans</a>
            </li>
          </ul>
          <ul className="d-flex navbar-nav">
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                English
              </a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#">Action</a></li>
                <li><a className="dropdown-item" href="#">Another action</a></li>
              </ul>
            </li>
            <button className="btn btn-outline-light">Sign Up</button>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
