import React from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col } from "react-bootstrap";
import ContactButton from "../Button/ContactButton";
import "./real-estate.css";

function KeyFeatures({ data }) {
  // Function to render key feature blocks
  const getkeyFeatureBlock = (item) => {
    return item?.fields?.keyFeatureBlock?.map((card, index) => (
      <div className="keyFeatures-item" key={card.sys?.id || index}>
        {card?.fields?.heading && (
          <h5 className="mb-0">{card.fields.heading}</h5>
        )}

        {card?.fields?.description && (
          <div className="description">
            {documentToReactComponents(card.fields.description)}
          </div>
        )}
      </div>
    ));
  };

  return (
    <section className="section keyFeatures-section pt-0">
      {data?.items?.map((item, index) => (
        <Container key={index}>
          <Row>
            <Col lg={5} className="d-lg-block d-none">
              {item?.fields?.keyFeatureImage?.fields?.file?.url && (
                <div className="keyFeatures-img">
                  <img
                    src={`https:${item.fields.keyFeatureImage.fields.file.url}`}
                    alt={item?.fields?.keyFeatureImage?.fields?.title}
                  />
                </div>
              )}
            </Col>
            <Col lg={7} className="right-col">
              <Row className="main-title align-items-end">
                <Col lg={8}>
                  <h2
                    className="mb-0"
                    dangerouslySetInnerHTML={{
                      __html: item.fields.keyFeatureHeading, // Fallback to default heading
                    }}
                  />
                </Col>
                <Col lg={4}>
                  <div className="text-lg-end mt-lg-0 mt-4">
                    <ContactButton />
                  </div>
                  {item?.fields?.keyFeatureImage?.fields?.file?.url && (
                    <div className="keyFeatures-img mt-5 d-lg-none d-block">
                      <img
                        src={`https:${item.fields.keyFeatureImage.fields.file.url}`}
                        alt={item?.fields?.keyFeatureImage?.fields?.title}
                      />
                    </div>
                  )}
                </Col>
              </Row>

              {/* Key Feature Blocks */}
              <div className="keyFeatures-block">
                {getkeyFeatureBlock(item)}
              </div>
            </Col>
          </Row>
        </Container>
      ))}
    </section>
  );
}

export default KeyFeatures;
