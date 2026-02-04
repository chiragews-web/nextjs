"use client";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import "./service.css";
import React, { useState, useEffect } from "react";
import { Tab, Nav, Container, Row, Col, Accordion } from "react-bootstrap";
function ServicesTab({ title, heading, description, servicesBlock = [] }) {
  // Track window size and update state accordingly
  const [isDesktop, setIsDesktop] = useState(true);
  // Update state when the window is resized
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    // Initial check
    handleResize();
    // Event listener for resizing
    window.addEventListener("resize", handleResize);
    // Cleanup event listener on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []); // Empty dependency array ensures this runs only once on mount and when unmounting
  // Check if all key values are empty or falsy
  if (
    !title &&
    !heading &&
    !description &&
    (!servicesBlock || servicesBlock.length === 0)
  ) {
    return null; // Hide the section if all values are empty
  }
  const ServiceTabs = () => {
    if (!servicesBlock.length) return null;
    return (
      <>
        {/* Desktop Tabs (â‰¥ lg) */}
        {isDesktop && (
          <div className="services-tabs d-flex desktop-tabs">
            <Tab.Container defaultActiveKey="0">
              <div className="tab-titles">
                <Nav variant="pills" className="flex-column">
                  {servicesBlock.map((card, index) => (
                    <Nav.Item key={card.sys?.id || index}>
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
                  {servicesBlock.map((card, index) => {
                    const hasTechImage = card?.fields?.technology?.some(
                      (asset) => asset?.fields?.file?.url
                    );
                    return (
                      <Tab.Pane
                        className="h-100"
                        eventKey={String(index)}
                        key={card.sys?.id || index}
                      >
                        <div className="tab-content-box h-100">
                          <div className="content mb-4">
                            {documentToReactComponents(
                              card?.fields?.description
                            )}
                          </div>
                          <Row className="icons-wrapper justify-content-between align-items-end">
                            {hasTechImage && (
                              <Col xxl={6} className="service-logo-block">
                                {card?.fields?.technology?.map((asset, i) => {
                                  const imgUrl = asset?.fields?.file?.url
                                    ? `https:${asset.fields.file.url}`
                                    : null;
                                  if (!imgUrl) return null;
                                  return (
                                    <div
                                      key={asset.sys?.id || i}
                                      className="service-logo rounded-pill"
                                    >
                                      <img
                                        src={imgUrl}
                                        alt={
                                          asset?.fields?.title || "Tech logo"
                                        }
                                      />
                                    </div>
                                  );
                                })}
                              </Col>
                            )}
                            {card?.fields?.buttonText &&
                              card?.fields?.buttonLink && (
                                <Col
                                  xxl={hasTechImage ? 6 : 12}
                                  className={`mb-2 ${
                                    hasTechImage ? "text-end" : "text-end"
                                  }`}
                                >
                                  <a
                                    className="button"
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
            <Accordion defaultActiveKey="0">
              {servicesBlock.map((card, index) => {
                const hasTechImage = card?.fields?.technology?.some(
                  (asset) => asset?.fields?.file?.url
                );
                return (
                  <Accordion.Item
                    eventKey={String(index)}
                    key={card.sys?.id || index}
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
                        {hasTechImage && (
                          <Col xxl={7} className="service-logo-block">
                            {card?.fields?.technology?.map((asset, i) => {
                              const imgUrl = asset?.fields?.file?.url
                                ? `https:${asset.fields.file.url}`
                                : null;
                              if (!imgUrl) return null;
                              return (
                                <div
                                  key={asset.sys?.id || i}
                                  className="service-logo rounded-pill"
                                >
                                  <img
                                    src={imgUrl}
                                    alt={asset?.fields?.title || "Tech logo"}
                                  />
                                </div>
                              );
                            })}
                          </Col>
                        )}
                        {card.fields.buttonText && card.fields.buttonLink && (
                          <div className="mt-3">
                            <a className="button" href={card.fields.buttonLink}>
                              {card.fields.buttonText}
                            </a>
                          </div>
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
    <section className="section services-section service-detail">
      <Container>
        {(title || heading || description) && (
          <div className="main-title text-center mb-5 pb-xxl-4 mx-auto">
            {title && <span className="sub-head mt-2">{title}</span>}
            {heading && <h2 className="mb-4">{heading}</h2>}
            {description && description.content?.length > 0 && (
              <div className="description ">
                {documentToReactComponents(description)}
              </div>
            )}
          </div>
        )}
        <ServiceTabs />
      </Container>
    </section>
  );
}
export default ServicesTab;
