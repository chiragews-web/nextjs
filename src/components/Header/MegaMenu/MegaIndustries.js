// src/components/header/MegaMenu/MegaIndustries.jsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Link from "next/link";
import ContactButton from "../../Button/ContactButton";

export default function MegaIndustries({ data }) {
  if (!data) return null;

  return (
    <div className="mega-menu industrie">
      <div className="mega-menu-wrapper">
        <Container>
          <Row className="mega-menu-flex text-start g-0">
            <Col md={4} className="menu-left">
              <div className="menu-title">
                <div className="h2 text-white">{data.hero.heading}</div>
                <ContactButton />
              </div>
            </Col>

            {/* Right industries list */}
            <Col md={8} className="menu-right">
              <p className="title">{data.hero.menutitle}</p>
              <ul className="menu-links">
                {data.industriesLinks?.map((ind, i) => (
                  <li key={i}>
                    <Link href={ind.url}>{ind.title}</Link>
                  </li>
                ))}
              </ul>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
}
