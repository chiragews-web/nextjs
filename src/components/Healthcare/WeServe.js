import "./healthcare.css";
import React from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col } from "react-bootstrap";
import ContactButton from "../Button/ContactButton";
function WeServe({ healthcare }) {
  return (
    <section className="section weserve-section pt-0">
      <Container>
        {healthcare?.items?.map((item, index) => (
          <Row
            className="gx-xxl-5 align-items-center flex-wrap-reverse"
            key={item.sys?.id || index}
          >
            <Col lg={6}>
              <div className="main-title">
                {item.fields.weServeHeading && (
                  <h2
                    dangerouslySetInnerHTML={{
                      __html: item.fields.weServeHeading,
                    }}
                  />
                )}
                {item.fields.weServeDescription && (
                  <div className="list-description">
                    {documentToReactComponents(item.fields.weServeDescription)}
                    <ContactButton className="mt-4" />
                  </div>
                )}
              </div>
            </Col>
            <Col lg={6} className="mb-lg-0 mb-md-5 mb-4">
              {item.fields.weServeImage?.fields?.file?.url && (
                <div className="image-block">
                  <img
                    className="radius"
                    src={item.fields.weServeImage.fields.file.url}
                    alt={item.fields.title}
                  />
                </div>
              )}
            </Col>
          </Row>
        ))}
      </Container>
    </section>
  );
}
export default WeServe;
