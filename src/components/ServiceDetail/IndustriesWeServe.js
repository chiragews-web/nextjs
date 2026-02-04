import "./service.css";
import React from "react";
import { Container, Accordion } from "react-bootstrap";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
function industriesWeServe({ data }) {
  const getIndustriesItem = (item) => {
    return (
      <Accordion defaultActiveKey="0">
        {item?.fields?.accordion?.map((card, index) => (
          <Accordion.Item
            eventKey={index.toString()}
            key={card.sys?.id || index}
          >
            {card?.fields?.heading && (
              <Accordion.Header as="div" className="h5">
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
    );
  };
  return (
    <section className="section IndustriesServe-section">
      {data?.map((item) => (
        <Container key={item.sys?.id}>
          <div className="main-title text-center mx-auto">
            {item.fields.heading && (
              <h2
                className="mb-32"
                dangerouslySetInnerHTML={{ __html: item.fields.heading }}
              />
            )}
            {item.fields.description && (
              <div className="description">
                {documentToReactComponents(item.fields.description)}
              </div>
            )}
          </div>
          <div className="industries-row">
            <div className="industries-accordion">
              {getIndustriesItem(item)}
            </div>
            <div className="industries-img">
              {item.fields.image?.fields?.file?.url && (
                <img
                  className="radius w-100 object-fit-cover"
                  src={item.fields.image.fields.file.url}
                  alt={item.fields.title || "Case study image"}
                />
              )}
            </div>
          </div>
        </Container>
      ))}
    </section>
  );
}
export default industriesWeServe;
