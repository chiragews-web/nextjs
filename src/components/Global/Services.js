// src/components/Global/Services.js
import React from "react";
import { Tab, Nav, Container, Row, Col, Accordion } from "react-bootstrap";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import "../Home/home.css"; // create a new CSS file (copy styles from home.css)

function Services({ data }) {
  if (!data?.items?.length) return null;

  const ServiceTabs = ({ item }) => {
    const services = item?.fields?.servicesBlock || [];
    if (!services.length) return null;

    return (
      <>
        {/* Desktop Tabs */}
        <div className="services-tabs desktop-tabs d-none d-lg-flex">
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
                {services.map((card, index) => (
                  <Tab.Pane
                    className="h-100"
                    eventKey={String(index)}
                    key={index}
                  >
                    <div className="tab-content-box h-100">
                      <div className="content mb-4">
                        {documentToReactComponents(card?.fields?.description)}
                      </div>
                      <Row className="icons-wrapper justify-content-between align-items-end">
                        <Col xxl={8} lg={9} className="service-logo-block">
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
                        </Col>
                        {card.fields.buttonText && card.fields.buttonLink && (
                          <Col xxl={4} lg={3} className="text-end mb-2">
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
                ))}
              </Tab.Content>
            </div>
          </Tab.Container>
        </div>

        {/* Tablet & Mobile Accordion */}
        <div className="services-tabs mobile-tabs d-lg-none">
          <Accordion defaultActiveKey="0">
            {services.map((card, index) => (
              <Accordion.Item
                eventKey={String(index)}
                key={index}
                className="mobile-service-block"
              >
                <Accordion.Header
                  as="div"
                  onClick={(e) => {
                    const target = e.currentTarget;
                    setTimeout(() => {
                      const yOffset = -70;
                      const y =
                        target.getBoundingClientRect().top +
                        window.pageYOffset +
                        yOffset;
                      window.scrollTo({ top: y, behavior: "smooth" });
                    }, 250);
                  }}
                >
                  <span className="tab-number me-2">{index + 1}.</span>
                  <span className="tab-heading">{card?.fields?.heading}</span>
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
            ))}
          </Accordion>
        </div>
      </>
    );
  };

  return (
    <section id="services" className="section services-section border">
      <Container fluid="lg">
        {data.items.map((item, index) => (
          <React.Fragment key={index}>
            <div className="main-title text-center mb-md-5 mb-4">
              <span className="sub-head mb-3">{item.fields.services}</span>
              <h2
                className="mb-0"
                dangerouslySetInnerHTML={{
                  __html: item.fields.servicesHeading,
                }}
              />
            </div>
            <ServiceTabs item={item} />
          </React.Fragment>
        ))}
      </Container>
    </section>
  );
}

export default Services;
