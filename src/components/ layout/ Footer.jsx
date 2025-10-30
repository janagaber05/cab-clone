import React from "react";
import "./ Footer.css";
import logo from "../../ Assets/logo.png";

const Footer = ({ columns = [], policies = [], socials = [] }) => {
  const defaultColumns = columns.length
    ? columns
    : [
        {
          title: "Support",
          links: [
            { label: "FAQs", href: "#" },
            { label: "Learning Center", href: "#" },
            { label: "Fees & Charges", href: "#" },
            { label: "Terms & Conditions", href: "#" },
          ],
        },
        {
          title: "Explore",
          links: [
            { label: "Local", href: "#" },
            { label: "Abroad", href: "#" },
            { label: "Business", href: "#" },
            { label: "Corporate", href: "#" },
          ],
        },
        {
          title: "Company",
          links: [
            { label: "Careers", href: "#" },
            { label: "Why CIB", href: "#" },
            { label: "Email us", href: "#" },
            { label: "System Status", href: "#" },
          ],
        },
      ];

  const defaultPolicies = policies.length
    ? policies
    : [
        { label: "CBE Approvals", href: "/" },
        { label: "Cookie Policy", href: "/" },
        { label: "Privacy Policy", href: "/" },
        { label: "User Agreements", href: "/" },
      ];

  const defaultSocials = socials.length ? socials : [];

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <img className="footer-logo" src={logo} alt="CIB" />
        </div>
        <div className="footer-cols">
          {defaultColumns.map((col) => (
            <div className="footer-col" key={col.title}>
              <h4 className="footer-col-title">{col.title}</h4>
              <ul className="footer-links">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <span>{link.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-apps">
          <span className="store-badge google">Get it on Google Play</span>
          <span className="store-badge apple">Download on the App Store</span>
        </div>
      </div>

      <div className="footer-mid">
        <div className="footer-mid__inner">
          <nav className="policy-links">
            {defaultPolicies.map((p) => (
              <span key={p.label}>{p.label}</span>
            ))}
          </nav>
          {defaultSocials.length > 0 ? (
            <div className="socials">
              {defaultSocials.map((s) => (
                <a key={s.label} className="social" href={s.href} aria-label={s.label}>{s.label}</a>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <div className="footer-bottom">Copyright © 2025 Commercial International Bank</div>
    </footer>
  );
};

export default Footer;


