import "./healthcare.css";
import React, { useEffect, useState } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col, Tabs, Tab, Accordion } from "react-bootstrap";
function Solution({ healthcare }) {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth > 1025 : false
  );
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth > 1025);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const renderSolutionTabs = (item) => {
    // âœ… Desktop view â†’ Tabs
    if (isDesktop) {
      return (
        <div className="solution-tabbing">
          <Tabs defaultActiveKey={0} id="solution-tabs">
            {item?.fields?.solutionTabbing?.map((card, index) => (
              <Tab
                key={index}
                eventKey={index}
                title={card?.fields?.heading || `Tab ${index + 1}`}
              >
                <Row className="solution-block align-items-center">
                  <Col lg={5} md={6}>
                    <div className="solution-content">
                      {card?.fields?.heading && (
                        <h3 className="h2 mb-4">{card.fields.heading}</h3>
                      )}
                      {card?.fields?.description && (
                        <div className="mb-32">
                          {documentToReactComponents(card.fields.description)}
                        </div>
                      )}
                      {card?.fields?.linkText && card?.fields?.lickUrl && (
                        <a className="button" href={card.fields.lickUrl}>
                          {card.fields.linkText}
                        </a>
                      )}
                    </div>
                  </Col>
                  <Col lg={7} md={6}>
                    {card?.fields?.image?.fields?.file?.url && (
                      <div className="solution-image">
                        <img
                          className="radius"
                          src={`https:${card.fields.image.fields.file.url}`}
                          alt={
                            card?.fields?.image?.fields?.title ||
                            "Solution image"
                          }
                        />
                      </div>
                    )}
                  </Col>
                </Row>
              </Tab>
            ))}
          </Tabs>
        </div>
      );
    }
    // âœ… Mobile view â†’ Accordion
    return (
      <Accordion defaultActiveKey="0" className="solution-tabbing">
        {item?.fields?.solutionTabbing?.map((card, index) => (
          <Accordion.Item eventKey={index.toString()} key={index}>
            <Accordion.Header as="div">
              {card?.fields?.heading || `Tab ${index + 1}`}
            </Accordion.Header>
            <Accordion.Body>
              <div className="solution-block">
                {card?.fields?.image?.fields?.file?.url && (
                  <div className="solution-image">
                    <img
                      className="radius img-fluid"
                      src={`https:${card.fields.image.fields.file.url}`}
                      alt={
                        card?.fields?.image?.fields?.title || "Solution image"
                      }
                    />
                  </div>
                )}
                <div className="solution-content">
                  {card?.fields?.heading && (
                    <h3 className="mb-4">{card.fields.heading}</h3>
                  )}
                  {card?.fields?.description && (
                    <div className="mb-4">
                      {documentToReactComponents(card.fields.description)}
                    </div>
                  )}
                  {card?.fields?.linkText && card?.fields?.lickUrl && (
                    <a className="button" href={card.fields.lickUrl}>
                      {card.fields.linkText}
                    </a>
                  )}
                </div>
              </div>
            </Accordion.Body>
          </Accordion.Item>
        ))}
      </Accordion>
    );
  };
  return (
    <section className="section solution-section pt-lg-5 pt-0 pb-0">
      {healthcare?.items?.map((item, index) => (
        <Container key={index}>
          <div className="main-title text-center">
            {item?.fields?.solutionTitle && (
              <span className="sub-head mb-2">{item.fields.solutionTitle}</span>
            )}
            {item?.fields?.solutionHeading && (
              <h2
                className="mb-4"
                dangerouslySetInnerHTML={{
                  __html: item.fields.solutionHeading,
                }}
              />
            )}
          </div>
          {renderSolutionTabs(item)}
        </Container>
      ))}
    </section>
  );
}
export default Solution;
