// src/components/Global/ContactInfo.js
import React from "react";
import { Row, Col } from "react-bootstrap";
import { contacts } from "./Content"; // ✅ shared data

export default function ContactInfo() {
  return (
    <Row className="contact-flex">
      {contacts.map((c) => (
        <Col
          key={c.title}
          md={6}
          className={`col-6 contact-info ${c.class || ""}`}
        >
          <a
            href={c.href}
            target={c.target}
            rel="noreferrer"
            className="text-white"
            title={`Contact via ${c.title}`} // accessibility
          >
            <span>
              {" "}
              <img src={c.icon.src} alt={c.title} />
            </span>
            <p>
              <span>{c.title}</span>
              {c.text}
            </p>
          </a>
        </Col>
      ))}
    </Row>
  );
}
