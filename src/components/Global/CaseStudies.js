// import "./style.css";
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Counter from "../Home/Counter";
import ContactButton from "../Button/ContactButton";
import {
  caseHeading,
  caseSubHeading,
  caseDescription,
  caseImage,
  caseCounter,
} from "./Content"; // adjust path as needed
function CaseStudies() {
  return (
    <section className="section casestudies-section border pt-0 pb-0 counter">
      <Container fluid className="p-0">
        <Row>
          {/* Omit image if you don't have a static one */}
          <Col lg={5}>
            {caseImage && (
              <img className="h-100" src={caseImage.src} alt="Case study" />
            )}
          </Col>
          <Col lg={7}>
            <div className="main-title">
              <span className="sub-head mb-2">{caseHeading}</span>
              <h2 className="text-white">{caseSubHeading}</h2>
              <div className="description">{caseDescription}</div>
              <Row className="counter-block g-4 gy-xxl-5 gy-4">
                {caseCounter.map((card, index) => (
                  <Col md={6} key={index} className="counter-item">
                    <div className="content">
                      <div className="heading-item">
                        <div className="text-white h3">
                          {card.sign}{" "}
                          <Counter end={parseInt(card.number || 0, 10)} />
                          {card.signAfter /* shown after number */}
                        </div>
                      </div>
                    </div>
                    {card.description && <p>{card.description}</p>}
                  </Col>
                ))}
              </Row>
              {ContactButton && (
                <div className="button-block text-md-end d-md-block d-none">
                  <ContactButton />
                </div>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
export default CaseStudies;
