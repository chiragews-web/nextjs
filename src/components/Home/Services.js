"use client";
import React, { useState, useEffect } from "react";
import { Tab, Nav, Container, Row, Col, Accordion } from "react-bootstrap";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
function Services({ home }) {
  const [isDesktop, setIsDesktop] = useState(true); // Track if the screen is desktop
  // Update state based on window size
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024); // Set to true for desktop, false for mobile/tablet
    };
    // Initial check
    handleResize();
    // Event listener for window resize
    window.addEventListener("resize", handleResize);
    // Cleanup the event listener on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []); // Empty dependency array ensures this runs once on mount
  const ServiceTabs = ({ item }) => {
    const services = item?.fields?.servicesBlock || [];
    if (services.length === 0) return null;
    return (
      <>
        {/* Desktop Tabs (â‰¥ lg) */}
        {isDesktop && (
          <div className="services-tabs d-flex desktop-tabs">
            <Tab.Container defaultActiveKey="0">
              <div className="tab-titles">
                <Nav variant="pills" className="flex-column">
                  {services.map((card, index) => (
                    <Nav.Item key={index}>
                      <Nav.Link className="h5 mb-0" eventKey={String(index)}>
                        <span className="tab-number pe-1">{index + 1}.</span>{" "}
                        {card?.fields?.heading}
                      </Nav.Link>
                    </Nav.Item>
                  ))}
                </Nav>
              </div>
              <div className="tab-content-col">
                <Tab.Content>
                  {services.map((card, index) => {
                    return (
                      <Tab.Pane
                        className="h-100"
                        eventKey={String(index)}
                        key={index}
                      >
                        <div className="tab-content-box h-100">
                          <div className="content mb-4">
                            {documentToReactComponents(
                              card?.fields?.description,
                            )}
                          </div>
                          <Row className="icons-wrapper justify-content-between align-items-end">
                            <Col xxl={7} lg={7} className="service-logo-block">
                              {card?.fields?.technology?.map((asset, i) => {
                                const imgUrl = asset?.fields?.file?.url
                                  ? `https:${asset.fields.file.url}`
                                  : null;
                                return (
                                  <div
                                    key={i}
                                    className="service-logo rounded-pill"
                                  >
                                    {imgUrl && (
                                      <img
                                        src={imgUrl}
                                        alt={
                                          asset?.fields?.title || "Tech logo"
                                        }
                                      />
                                    )}
                                  </div>
                                );
                              })}
                            </Col>
                            {card.fields.buttonText &&
                              card.fields.buttonLink && (
                                <Col xxl={4} lg={4} className="text-end mb-2">
                                  <a
                                    className="button button-large"
                                    href={card.fields.buttonLink}
                                  >
                                    {card.fields.buttonText}
                                  </a>
                                </Col>
                              )}
                          </Row>
                        </div>
                      </Tab.Pane>
                    );
                  })}
                </Tab.Content>
              </div>
            </Tab.Container>
          </div>
        )}
        {/* Mobile Accordion (< lg) */}
        {!isDesktop && (
          <div className="services-tabs mobile-tabs">
            <Accordion defaultActiveKey="0" alwaysOpen={false}>
              {services.map((card, index) => {
                return (
                  <Accordion.Item
                    eventKey={String(index)}
                    key={index}
                    className="mobile-service-block"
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
                      <span className="tab-number me-2">{index + 1}.</span>
                      <span className="tab-heading">
                        {card?.fields?.heading}
                      </span>
                    </Accordion.Header>
                    <Accordion.Body>
                      <div className="tab-content-box">
                        <div className="mb-4">
                          {documentToReactComponents(card?.fields?.description)}
                        </div>
                        <div className="service-logo-block">
                          {card?.fields?.technology?.map((asset, i) => {
                            const imgUrl = asset?.fields?.file?.url
                              ? `https:${asset.fields.file.url}`
                              : null;
                            return (
                              <div
                                key={asset.sys?.id || i}
                                className="service-logo rounded-pill"
                              >
                                {imgUrl && (
                                  <img
                                    src={imgUrl}
                                    alt={asset?.fields?.title || "Tech logo"}
                                  />
                                )}
                              </div>
                            );
                          })}
                        </div>
                        {card.fields.buttonText && card.fields.buttonLink && (
                          <a
                            className="button button-large mt-32"
                            href={card.fields.buttonLink}
                          >
                            {card.fields.buttonText}
                          </a>
                        )}
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                );
              })}
            </Accordion>
          </div>
        )}
      </>
    );
  };
  return (
    <section id="services" className="section services-section border">
      <Container fluid="lg">
        {home?.items?.map((item, index) => (
          <React.Fragment key={index}>
            <div className="main-title text-center mb-md-4 pb-md-3 mb-4">
              <span className="sub-head">{item.fields.services}</span>
              <h2 className="h1 mb-0">{item.fields.servicesHeading}</h2>
            </div>
            <ServiceTabs item={item} />
          </React.Fragment>
        ))}
      </Container>
    </section>
  );
}
export default Services;
