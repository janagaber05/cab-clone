import React from "react";
import "./Navbar.css";
import logo from "../../ Assets/logo.png";

const Navbar = ({ items = [], logoSrc = logo }) => {
  return (
    <nav className="cib-navbar">
      <div className="cib-navbar__inner">
        <div className="cib-navbar__brand">
          <img src={logoSrc} alt="CIB" className="cib-navbar__logo" />
        </div>
        <ul className="cib-navbar__menu">
          {items.map((label) => (
            <li key={label} className="cib-navbar__item">
              <span className="cib-navbar__link">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;


