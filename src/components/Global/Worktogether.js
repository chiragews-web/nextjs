import "../Home/home.css";
// Worktogether.js
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Counter from "../Home/Counter";
import Reviews from "../Global/Reviews";
import ContactButton from "../Button/ContactButton";
// âœ… Only named exports
import { workheading, workdescription, Work as workStats } from "./Content";
function StaticWorkTogetherSection() {
  return (
    <section className="section worktogether-section border">
      <Container fluid="lg">
        <Row className="main-title">
          <Col md={8}>
            <Reviews />
            <h2 className="text-white">{workheading}</h2>
          </Col>
          <Col lg={4} className="mt-lg-0 mt-md-3">
            <div className="right-block ms-lg-auto">
              <p className="text-white description">{workdescription}</p>
              <ContactButton />
            </div>
          </Col>
        </Row>
        <Row className="g-2 d-md-flex d-none">
          {(workStats || []).map((card, idx) => (
            <Col lg={3} md={6} key={idx}>
              <div className="review-block h-100">
                <Row className="align-items-center mb-4">
                  <Col md={7} className="col-8">
                    <p className="title mb-0">
                      <span>
                        <svg
                          width="10"
                          height="10"
                          viewBox="0 0 10 10"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M9.75617 5.26812L6.09992 8.92437C6.02369 9.0006 5.9203 9.04342 5.8125 9.04342C5.7047 9.04342 5.60131 9.0006 5.52508 8.92437C5.44885 8.84814 5.40602 8.74475 5.40602 8.63694C5.40602 8.52914 5.44885 8.42575 5.52508 8.34952L8.48816 5.38694H0.53125C0.423506 5.38694 0.320175 5.34414 0.243988 5.26796C0.167801 5.19177 0.125 5.08844 0.125 4.98069C0.125 4.87295 0.167801 4.76962 0.243988 4.69343C0.320175 4.61725 0.423506 4.57444 0.53125 4.57444H8.48816L5.52508 1.61187C5.44885 1.53564 5.40602 1.43225 5.40602 1.32444C5.40602 1.21664 5.44885 1.11325 5.52508 1.03702C5.60131 0.960794 5.7047 0.917969 5.8125 0.917969C5.9203 0.917969 6.02369 0.960794 6.09992 1.03702L9.75617 4.69327C9.79394 4.731 9.82391 4.77581 9.84435 4.82512C9.8648 4.87444 9.87532 4.92731 9.87532 4.98069C9.87532 5.03408 9.8648 5.08695 9.84435 5.13626C9.82391 5.18558 9.79394 5.23039 9.75617 5.26812Z"
                            fill="white"
                          ></path>
                        </svg>
                      </span>
                      {card.title}
                    </p>
                  </Col>
                  <Col md={5} className="col-4">
                    <div className="h2 text-end mb-0">
                      <Counter end={parseInt(card.number || 0, 10)} />
                      {card.sign}
                    </div>
                  </Col>
                </Row>
                <div className="des">{card.description}</div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
export default StaticWorkTogetherSection;
