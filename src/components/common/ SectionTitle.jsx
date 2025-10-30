import React from "react";
import "./ SectionTitle.css";

const SectionTitle = ({ kicker, title, subtitle }) => {
  return (
    <div className="section-title">
      {kicker ? <div className="section-title__kicker">{kicker}</div> : null}
      {title ? <h2 className="section-title__title">{title}</h2> : null}
      {subtitle ? (
        <p className="section-title__subtitle">{subtitle}</p>
      ) : null}
    </div>
  );
};

export default SectionTitle;


