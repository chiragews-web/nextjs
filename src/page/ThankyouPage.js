import React, { useEffect } from "react";
import { Container } from "react-bootstrap";
import { Helmet } from "react-helmet-async";
import thankicon from "../assets/thankyou/thank-you.svg";

function ThankyouPage({ metaThankyou, descThankyou }) {
  // Destructure props correctly
  useEffect(() => {
    document.title = metaThankyou; // Dynamically update document title
  }, [metaThankyou]); // Ensure the title changes when the prop changes

  return (
    <>
      <Helmet>
        <title>{metaThankyou}</title> {/* Use props correctly */}
        <meta name="description" content={descThankyou} />{" "}
        {/* Add the description meta tag */}
      </Helmet>
      <main className="site-main">
        <section className="thank-you-section border">
          <Container>
            <div className="main-title text-center mx-auto">
              <img src={thankicon} className="img-size" alt="Thank you icon" />
              <h1 className="text-white">
                Thank You for Submitting Your Request!
              </h1>
              <p className="text-white my-4">
                We’ve received your submission and will review it as soon as
                possible. One of our team members will get in touch with you
                shortly.
              </p>
              <a className="button button-large" href="/">
                <span>Go To Home</span>
              </a>
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}

export default ThankyouPage;
