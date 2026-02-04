import React from "react";
import { Container } from "react-bootstrap";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import "./contact.css";

function location({ contact }) {
  return (
    <section className="section location-section">
      {contact?.items?.map((item, index) => (
        <Container key={index}>
          <div className="main-title">
            {item.fields.locationsHeading && (
              <h2 className="mb-lg-4 mb-3">{item.fields.locationsHeading}</h2>
            )}

            {item.fields.locationDescription && (
              <div className="">
                {documentToReactComponents(item?.fields?.locationDescription)}
              </div>
            )}
          </div>
          <div className="location-block">
            <div className="contact-location">
              {item.fields.locationIn && <h4>{item.fields.locationIn}</h4>}
              {item.fields.locationInAddress && (
                <p>{item.fields.locationInAddress}</p>
              )}
              {item.fields.inLocationLink && (
                <a
                  className="link icon"
                  href={item.fields.inLocationLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  GET DIRECTIONS
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="9"
                    viewBox="0 0 15 9"
                    fill="none"
                  >
                    <path
                      d="M14.3536 4.85355C14.5488 4.65829 14.5488 4.34171 14.3536 4.14645L11.1716 0.964466C10.9763 0.769204 10.6597 0.769204 10.4645 0.964466C10.2692 1.15973 10.2692 1.47631 10.4645 1.67157L13.2929 4.5L10.4645 7.32843C10.2692 7.52369 10.2692 7.84027 10.4645 8.03553C10.6597 8.2308 10.9763 8.2308 11.1716 8.03553L14.3536 4.85355ZM0 4.5V5H14V4.5V4H0V4.5Z"
                      fill="#508FFF"
                    ></path>
                  </svg>
                </a>
              )}
            </div>
            <div className="contact-location">
              {item.fields.locationUsa && <h4>{item.fields.locationUsa}</h4>}
              {item.fields.locationUsaAddress && (
                <p>{item.fields.locationUsaAddress}</p>
              )}
              {item.fields.usaLocationLink && (
                <a
                  className="link icon"
                  href={item.fields.usaLocationLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  GET DIRECTIONS
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="9"
                    viewBox="0 0 15 9"
                    fill="none"
                  >
                    <path
                      d="M14.3536 4.85355C14.5488 4.65829 14.5488 4.34171 14.3536 4.14645L11.1716 0.964466C10.9763 0.769204 10.6597 0.769204 10.4645 0.964466C10.2692 1.15973 10.2692 1.47631 10.4645 1.67157L13.2929 4.5L10.4645 7.32843C10.2692 7.52369 10.2692 7.84027 10.4645 8.03553C10.6597 8.2308 10.9763 8.2308 11.1716 8.03553L14.3536 4.85355ZM0 4.5V5H14V4.5V4H0V4.5Z"
                      fill="#508FFF"
                    ></path>
                  </svg>
                </a>
              )}
            </div>
          </div>
        </Container>
      ))}
    </section>
  );
}

export default location;
