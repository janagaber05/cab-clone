import React from "react";
import "./Card.css";

const Card = ({ image, title, description, linkText = "Read more" }) => {
  return (
    <article className="card">
      {image ? (
        <div className="card__image" style={{ backgroundImage: `url(${image})` }} />
      ) : null}
      <div className="card__body">
        {title ? <h3 className="card__title">{title}</h3> : null}
        {description ? <p className="card__desc">{description}</p> : null}
        <span className="card__link">{linkText}</span>
      </div>
    </article>
  );
};

export default Card;


