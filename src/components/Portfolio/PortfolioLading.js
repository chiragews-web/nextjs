"use client";
import React, { useEffect, useState } from "react";
import "./portfolio.css";
import { Container, Row, Col } from "react-bootstrap";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import useContentful from "../../useContentful";
function PortfolioLanding() {
  const [content, setContent] = useState([]);
  const { getPortfolioLandingPage } = useContentful();
  useEffect(() => {
    getPortfolioLandingPage().then((res) => {
      setContent(res?.items || []);
    });
  }, [getPortfolioLandingPage]);
  return (
    <>
      {content.map((con, index) => {
        return (
          <section
            key={index}
            id={`portfolio-${index}`}
            className="portfolio-banner"
          >
            <Container>
              <Row className="main-title align-items-end">
                <Col lg={6}>
                  <h1 className="mb-0">{con?.fields?.title}</h1>
                </Col>
                <Col lg={6}>
                  <div className="description text-lg-end ms-lg-auto mt-lg-0 mt-3">
                    {documentToReactComponents(con?.fields?.description)}
                  </div>
                </Col>
              </Row>
            </Container>
          </section>
        );
      })}
    </>
  );
}
export default PortfolioLanding;
