import "./about.css";
import React from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer"; // for rich text rendering
import { Container, Row, Col } from "react-bootstrap";
function TechnologyUsed({ about }) {
  return (
    <>
      {about?.items?.map((item, index) => {
        return (
          <section
            key={item?.sys?.id || index}
            className="section partnerAboutBlock"
          >
            <Container>
              <Row className="justify-content-between align-items-center">
                {/* Heading Section */}
                <Col xl={4}>
                  <div className="main-title">
                    {item?.fields?.partnersHeading &&
                      documentToReactComponents(item?.fields?.partnersHeading)}
                  </div>
                </Col>
                {/* Logos Section */}
                <Col xl={7} className="mt-xl-0 mt-5">
                  <Row className="partnerLogo g-0 text-center">
                    {/* Loop over partnerLogo images */}
                    {item?.fields?.partnerLogo?.map((logo, logoIndex) => (
                      <Col
                        md={4}
                        xs={6}
                        key={logoIndex}
                        className="singlePartnerLogo"
                      >
                        <img
                          src={logo?.fields?.file?.url} // Assuming the logo field contains a file object with url
                          alt="Partner Logo"
                        />
                      </Col>
                    ))}
                  </Row>
                </Col>
              </Row>
            </Container>
          </section>
        );
      })}
    </>
  );
}
export default TechnologyUsed;
