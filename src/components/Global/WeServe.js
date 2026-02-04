import React from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col } from "react-bootstrap";
import ContactButton from "../Button/ContactButton";

function WeServe({ data }) {
  if (!data?.items?.length) return null;

  return (
    <section className="section weserve-section pt-0">
      <Container>
        {data.items.map((item) => (
          <Row
            className="gx-xxl-5 align-items-center flex-wrap-reverse"
            key={item.sys?.id || "no-item-id"}
          >
            <Col lg={6}>
              <div className="main-title">
                {item?.fields?.heading && (
                  <h2
                    className="mb-4"
                    dangerouslySetInnerHTML={{
                      __html: item.fields.heading,
                    }}
                  />
                )}

                {/* Render the problemsDescription */}
                {item?.fields?.description && (
                  <div className="list-description">
                    {documentToReactComponents(item.fields.description)}
                  </div>
                )}

                <ContactButton className="mt-4" />
              </div>
            </Col>
            <Col lg={6} className="mb-lg-0 mb-md-5 mb-4">
              {item.fields.image?.fields?.file?.url && (
                <div className="image-block">
                  <img
                    className="radius"
                    src={item.fields.image.fields.file.url}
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
