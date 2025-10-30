import React from "react";
import "./ Button.css";

const Button = ({ children, variant = "primary" }) => {
  const className = `btn btn-${variant}`;
  return <span className={className}>{children}</span>;
};

export default Button;


