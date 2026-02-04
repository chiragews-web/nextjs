import { Container } from "react-bootstrap";

export const metadata = {
  title: "404",
};

export default function NotFound() {
  return (
    <main className="site-main">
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
}
