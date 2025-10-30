import React from "react";
import Navbar from "./ Navbar";
import "./Header.css";
import defaultHero from "../../ Assets/hero img.png";

const Header = ({
  title = "CIB",
  subtitle = "Delivering value to our clients, our community and our shareholders",
  buttonText = "Discover more",
  onCtaClick,
  backgroundImage,
}) => {
  const menuItems = [
    "About Us",
    "Investor Relations",
    "Responsible Banking",
    "Newsroom",
    "Learning Center",
    "Careers",
    "Others",
  ];

  const bg = backgroundImage || defaultHero;

  return (
    <header className="site-header">
      <Navbar items={menuItems} />
      <section className="hero" style={{ backgroundImage: `url(${bg})` }}>
        <div className="hero__overlay" />
        <div className="hero__content">
          <h1 className="hero__title">{title}</h1>
          <p className="hero__subtitle">{subtitle}</p>
          {buttonText ? (
            <span className="hero__button">{buttonText}</span>
          ) : null}
        </div>
      </section>
    </header>
  );
};

export default Header;


