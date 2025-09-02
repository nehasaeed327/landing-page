import React from "react";

const Footer = () => {
  return (
    <footer className="footer py-3">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center">

          {/* Empty div to preserve spacing like original */}
          <div></div>

          {/* Navigation Links */}
          <ul className="nav">
            <li className="nav-item">
              <a href="#" className="nav-link px-2 text-white">Feature</a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link px-2 text-white">Solutions</a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link px-2 text-white">Pricing & Plans</a>
            </li>
          </ul>

          {/* Social Icons */}
          <div className="social-icons d-flex gap-3">
            <a href="#" className="text-white" aria-label="Instagram">
              <i className="bi bi-instagram fs-5"></i>
            </a>
            <a href="#" className="text-white" aria-label="Twitter">
              <i className="bi bi-twitter fs-5"></i>
            </a>
            <a href="#" className="text-white" aria-label="Community">
              <i className="bi bi-discord fs-5"></i>
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
