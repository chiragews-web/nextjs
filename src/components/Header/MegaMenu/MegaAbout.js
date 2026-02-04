// src/components/header/MegaAbout.jsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function MegaAbout({ data }) {
  if (!data) return null;

  return (
    <div className="mega-menu about">
      <div className="mega-menu-wrapper">
        <Container>
          <Row className="mega-menu-flex text-start">
            {/* Left hero */}
            <Col lg={8} className="mega-about-hero">
              <div
                className="h2 mb-0 menu-about-heading"
                dangerouslySetInnerHTML={{ __html: data?.hero?.heading }}
              ></div>
            </Col>

            {/* Right columns + CTAs */}
            <Col lg={4} className="mega-about-links">
              <Row>
                {data?.cols?.map((col, i) => (
                  <Col key={i}>
                    <div className="title">{col.heading}</div>
                    <ul className="menu-links">
                      {col.links.map((l, j) => (
                        <li key={j}>
                          <a href={l.url}>{l.title}</a>
                        </li>
                      ))}
                    </ul>
                  </Col>
                ))}
              </Row>
            </Col>
            <Col lg={8} className="d-flex align-items-end">
              {Array.isArray(data?.hero?.badges) && (
                <div className="about-logo">
                  {data.hero.badges.map((b, i) => (
                    <div key={i}>
                      <img src={b.logo} alt={b.caption} />
                    </div>
                  ))}
                </div>
              )}
            </Col>
            <Col lg={4} className="d-lg-block d-none">
              <div className="title contact-title">CONTACT US</div>

              <Row className="contact-flex">
                {data?.ctas?.map((c, i) => (
                  <Col key={i} className={`contact-info ${c.class || ""} `}>
                    <a
                      className="text-white"
                      href={c.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>
                        {" "}
                        <img src={c.icon} alt={c.title} />
                      </span>
                      <p className="cta__text">
                        <span>{c.title}</span>
                        {c.text}
                      </p>
                    </a>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
}
