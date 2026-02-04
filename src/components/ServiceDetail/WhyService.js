"use client";
import React, { useState, useEffect } from "react";
import "./service.css";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Tab, Nav, Container, Row, Col, Accordion } from "react-bootstrap";
function WhyService({ heading, description, servicesBlock = [] }) {
  // Hooks for screen width management
  const [isMobile, setIsMobile] = useState(false);
  // useEffect hook for handling window resize events
  useEffect(() => {
    // Function to check if the window width is less than 1024px (mobile)
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024); // Set to true if screen width is less than 1024px
    };
    // Run it initially to set the correct state
    handleResize();
    // Event listener to update the state on window resize
    window.addEventListener("resize", handleResize);
    // Cleanup the event listener when the component is unmounted
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); // Empty dependency array ensures the effect runs only once on mount
  // If heading, description, or servicesBlock is empty, hide the entire section
  if (!heading && !description && !servicesBlock?.length) return null;
  // Tabs (Desktop) and Accordion (Mobile) rendering logic
  const ServiceTabs = () => {
    if (!servicesBlock.length) return null;
    // If the screen width is less than 1024px, render the Accordion
    if (isMobile) {
      return (
        <div className="why-accordion">
          <Accordion defaultActiveKey="0">
            {servicesBlock.map((card, index) => (
              <Accordion.Item
                eventKey={String(index)}
                key={card.sys?.id || index}
              >
                <Accordion.Header
                  as="div"
                  onClick={(e) => {
                    const target = e.currentTarget;
                    // wait 1 second for expansion
                    setTimeout(() => {
                      const yOffset = -70; // adjust to your sticky header height
                      const y =
                        target.getBoundingClientRect().top +
                        window.pageYOffset +
                        yOffset;
                      window.scrollTo({ top: y, behavior: "smooth" });
                    }, 250);
                  }}
                >
                  {card?.fields?.heading}
                </Accordion.Header>
                <Accordion.Body>
                  <Row>
                    <Col lg={12}>
                      <Row className="technology-block-img g-3">
                        {card?.fields?.technology?.map((asset, i) => {
                          const imgUrl = asset?.fields?.file?.url
                            ? `https:${asset.fields.file.url}`
                            : null;
                          return (
                            <Col xs={6} key={asset.sys?.id || i}>
                              <div className="tab-img technology h-100">
                                {imgUrl && (
                                  <img
                                    src={imgUrl}
                                    alt={asset?.fields?.title || "Tech logo"}
                                  />
                                )}
                              </div>
                            </Col>
                          );
                        })}
                      </Row>
                    </Col>
                    <Col lg={12} className="mt-4 pt-2">
                      <div className="tabs-content">
                        {documentToReactComponents(card?.fields?.description)}
                        {card.fields.buttonText && card.fields.buttonLink && (
                          <a
                            className="button mb-0 mt-md-2"
                            href={card.fields.buttonLink}
                          >
                            {card.fields.buttonText}
                          </a>
                        )}
                      </div>
                    </Col>
                  </Row>
                </Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        </div>
      );
    } else {
      // If the screen width is 1024px or larger, render the Tabs
      return (
        <div className="why-tabs">
          <Tab.Container defaultActiveKey="0">
            <div className="why-tabs-titles">
              <Nav variant="pills" className="tabs-titles">
                {servicesBlock.map((card, index) => (
                  <Nav.Item key={card.sys?.id || index}>
                    <Nav.Link eventKey={String(index)}>
                      <span>{card?.fields?.heading}</span>
                    </Nav.Link>
                  </Nav.Item>
                ))}
              </Nav>
            </div>
            <div className="why-tabs-content">
              <Tab.Content>
                {servicesBlock.map((card, index) => (
                  <Tab.Pane
                    eventKey={String(index)}
                    key={card.sys?.id || index}
                  >
                    <Row className="g-5">
                      <Col lg={6}>
                        <div className="tabs-content">
                          {documentToReactComponents(card?.fields?.description)}
                          {card.fields.buttonText && card.fields.buttonLink && (
                            <a
                              className="button mb-0 mt-2"
                              href={card.fields.buttonLink}
                            >
                              {card.fields.buttonText}
                            </a>
                          )}
                        </div>
                      </Col>
                      <Col lg={6}>
                        <Row className="technology-block-img gy-4">
                          {card?.fields?.technology?.map((asset, i) => {
                            const imgUrl = asset?.fields?.file?.url
                              ? `https:${asset.fields.file.url}`
                              : null;
                            return (
                              <Col md={6} key={asset.sys?.id || i}>
                                <div className="tab-img technology h-100">
                                  {imgUrl && (
                                    <img
                                      src={imgUrl}
                                      alt={asset?.fields?.title || "Tech logo"}
                                    />
                                  )}
                                </div>
                              </Col>
                            );
                          })}
                        </Row>
                      </Col>
                    </Row>
                  </Tab.Pane>
                ))}
              </Tab.Content>
            </div>
          </Tab.Container>
        </div>
      );
    }
  };
  return (
    <section className="section WhyService-section">
      <Container>
        <div className="main-title text-center mx-auto">
          {heading && (
            <h2
              className="mb-32"
              dangerouslySetInnerHTML={{ __html: heading }}
            />
          )}
          <div>{documentToReactComponents(description)}</div>
        </div>
        <ServiceTabs />
      </Container>
    </section>
  );
}
export default WhyService;
