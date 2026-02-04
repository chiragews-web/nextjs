import React from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col } from "react-bootstrap";
import ContactButton from "../Button/ContactButton";

function Problems({ data }) {
  if (!data?.items?.length) return null;

  const getCards = (item) =>
    item?.fields?.problemsBlock?.map((card, index) => {
      const cardId = card.sys?.id || `no-id-${index}`;
      const itemId = item.sys?.id || "no-item-id";

      return (
        <Col md={6} key={`${cardId}-${itemId}`}>
          <div className="problems-item">
            {card?.fields?.image?.fields?.file?.url && (
              <img
                src={`https:${card.fields.image.fields.file.url}`}
                alt={card?.fields?.image?.fields?.title || "Problem image"}
              />
            )}
            {card?.fields?.heading && (
              <h5 className="mb-4">{card.fields.heading}</h5>
            )}
            {card?.fields?.description && (
              <div>{documentToReactComponents(card.fields.description)}</div>
            )}
          </div>
        </Col>
      );
    });

  return (
    <section className="section problems-section">
      <Container>
        {data.items.map((item) => (
          <Row className="align-items-start" key={item.sys?.id || "no-item-id"}>
            <Col lg={5} className="sticky-scroll ">
              <div className="main-title">
                {item?.fields?.problemsHeading && (
                  <h2
                    className="mb-4"
                    dangerouslySetInnerHTML={{
                      __html: item.fields.problemsHeading,
                    }}
                  />
                )}

                {/* Render the problemsDescription */}
                {item?.fields?.problemsDescription && (
                  <div className="mb-32">
                    {documentToReactComponents(item.fields.problemsDescription)}
                  </div>
                )}

                <ContactButton />
              </div>
            </Col>

            <Col lg={7} className="mt-lg-0 mt-4 pt-lg-0 pt-2">
              <Row className="problems-block">{getCards(item)}</Row>
            </Col>
          </Row>
        ))}
      </Container>
    </section>
  );
}

export default Problems;
