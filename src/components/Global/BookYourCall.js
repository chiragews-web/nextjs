import "../Home/home.css";
import React from "react";
import { Container } from "react-bootstrap";
// pull from Content.js
import { calendlyHeading, calendlysubHeading, calendlyIframe } from "./Content";
function BookYourCall() {
  return (
    <section id="book-call" className="section calendly-section pb-0">
      <Container>
        <div className="main-title text-center">
          <span className="sub-head">{calendlyHeading}</span>
          <h2 className="h1 mb-0">{calendlysubHeading}</h2>
        </div>
        <div
          className="calendar-block d-flex justify-content-center mx-auto"
          dangerouslySetInnerHTML={{ __html: calendlyIframe }}
        />
      </Container>
    </section>
  );
}
export default BookYourCall;
