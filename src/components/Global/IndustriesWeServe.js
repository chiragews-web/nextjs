import React from "react";
import { Container, Accordion } from "react-bootstrap";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

function IndustriesWeServe({ data }) {
  if (!data?.items?.length) return null;

  return (
    <section className="section IndustriesServe-section">
      {data.items.map((item, itemIndex) => {
        const fields = item.fields || {};

        return (
          <Container key={item.sys?.id || `industries-${itemIndex}`}>
            {/* Title & Description */}
            <div className="main-title text-center mx-auto">
              {fields.heading && (
                <h2
                  className="mb-32"
                  dangerouslySetInnerHTML={{ __html: fields.heading }}
                />
              )}
              {fields.description && (
                <div className="description">
                  {documentToReactComponents(fields.description)}
                </div>
              )}
            </div>

            <div className="industries-row">
              {/* Accordion */}
              {fields.accordion?.length > 0 && (
                <div className="industries-accordion">
                  <Accordion defaultActiveKey="0">
                    {fields.accordion.map((card, index) => (
                      <Accordion.Item
                        eventKey={index.toString()}
                        key={card.sys?.id || `accordion-${index}`}
                      >
                        {card?.fields?.heading && (
                          <Accordion.Header as="h5">
                            <span className="accordion-number">
                              {index + 1 < 10 ? `0${index + 1}` : index + 1}
                            </span>
                            {card.fields.heading}
                          </Accordion.Header>
                        )}
                        <Accordion.Body>
                          {card?.fields?.description &&
                            documentToReactComponents(card.fields.description)}
                        </Accordion.Body>
                      </Accordion.Item>
                    ))}
                  </Accordion>
                </div>
              )}

              {/* Image */}
              {fields.image?.fields?.file?.url && (
                <div className="industries-img">
                  <img
                    className="radius w-100 h-100 object-fit-cover"
                    src={fields.image.fields.file.url}
                    alt={fields.title || "Industries Image"}
                  />
                </div>
              )}
            </div>
          </Container>
        );
      })}
    </section>
  );
}

export default IndustriesWeServe;
