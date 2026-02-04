import "./service.css";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Container, Row, Col } from "react-bootstrap";
import ContactButton from "../Button/ContactButton";
function ServiceInfo({ heading, servicesInfo = [] }) {
  if (!heading && (!servicesInfo || servicesInfo.length === 0)) {
    return null;
  }
  const ServicesInfo = () => {
    if (!servicesInfo.length) return null;
    return (
      <>
        {servicesInfo.map((card, index) => (
          <Col md={6} key={card.sys?.id || index}>
            <div className="withus-service fs-16">
              {card.fields.image?.fields?.file?.url && (
                <img
                  src={card.fields.image.fields.file.url}
                  alt={card.fields.title || "Service image"}
                />
              )}
              {card.fields.heading && (
                <p className="h5 my-3">{card.fields.heading}</p>
              )}
              {card.fields.description &&
                documentToReactComponents(card.fields.description)}
            </div>
          </Col>
        ))}
      </>
    );
  };
  return (
    <section className="section withus-section">
      <Container>
        <Row className="industries-row justify-content-between g-0">
          <Col lg={5} className="mb-lg-0 mb-4 industries-accordion">
            <div className="main-title">
              {documentToReactComponents(heading)}
              <ContactButton />
            </div>
          </Col>
          {servicesInfo.length > 0 && (
            <Col xxl={7} lg={6} className="industries-img">
              <Row className="with-us-block g-md-4 g-2">
                <ServicesInfo />
              </Row>
            </Col>
          )}
        </Row>
      </Container>
    </section>
  );
}
export default ServiceInfo;
