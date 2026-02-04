import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Container } from "react-bootstrap";

const NotFound = ({ metaNotFound }) => {
  useEffect(() => {
    // console.log("404 page rendered");
  }, []);

  return (
    <main className="site-main">
      <Helmet>
        <title>{metaNotFound || "404 Page Not Found"}</title>
      </Helmet>
      <section className="error-section border">
        <Container>
          <div className="main-title text-center mx-auto">
            <h1 className="text-white">404</h1>
            <p className="text-white my-4">
              Oops! The page you're looking for does not exist.
            </p>
            <a className="button button-large" href="/">
              <span>Go To Home</span>
            </a>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default NotFound;
