import React from "react";
import "./ NewsCard.css";

const NewsCard = ({ image, meta, headline, text, href = "#" }) => {
  return (
    <article className="news-card">
      {image ? (
        <div className="news-card__image" style={{ backgroundImage: `url(${image})` }} />
      ) : null}
      <div>
        {meta ? <p className="news-card__meta">{meta}</p> : null}
        {headline ? <h3 className="news-card__headline">{headline}</h3> : null}
        {text ? <p className="news-card__text">{text}</p> : null}
      </div>
    </article>
  );
};

export default NewsCard;


