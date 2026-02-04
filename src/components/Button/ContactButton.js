import React from "react";

const ContactButton = ({
  text,
  url = "/contact",
  className = "",
  children,
}) => {
  return (
    <a href={url} className={`button ${className}`}>
      {children || text || "Schedule a Consultation"}
    </a>
  );
};

export default ContactButton;
