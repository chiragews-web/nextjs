// src/components/shortcodes/Reviews.jsx
import React from "react";
import { Row, Col } from "react-bootstrap";
import star from "../../assets/images/star.svg";
import Clutch from "../../assets/images/clutch-logo.svg";
import Google from "../../assets/images/google_logo.png";
import GoodFirms from "../../assets/images/Goodfirms.png";
import TopDevelopers from "../../assets/images/topDevelopers.svg";

const reviews = [
  {
    rating: "5.0",
    source: "Clutch",
    logo: Clutch,
    link: "https://clutch.co/profile/elite-web-solutions",
  },
  {
    rating: "4.9",
    source: "Google",
    logo: Google,
    link: "https://www.google.com/search?sca_esv=2bdaff5eaf256dbe&rlz=1C1RXQR_enIN1005IN1005&sxsrf=AE3TifN7O4qDI3IOaBgXWYCyD2gr6N6KRg:1758185979253&si=AMgyJEtREmoPL4P1I5IDCfuA8gybfVI2d5Uj7QMwYCZHKDZ-E04KY1FQ6Jq-MUrFpvWmmuh73z3CpkQMWCAc0qVMk2mlXIPcl8n8uQCBQwOGNyLTTvMmW_ensAKeefLsRrCGlOgevhwWA7IuKrC46exCGTsynAjByA%3D%3D&q=Elite+Web+Solutions+Reviews&sa=X&ved=2ahUKEwiVgPiV-eGPAxVNdPUHHZaKAa8Q0bkNegQIIxAE&cshid=1758186039772288&biw=1920&bih=945&dpr=1#lrd=0x395e833096e5c6cf:0x4533b874dc80139c,1",
  },
  {
    rating: "5.0",
    source: "GoodFirms",
    logo: GoodFirms,
    link: "https://www.goodfirms.co/company/elite-web-solutions",
  },
  {
    rating: "5.0",
    source: "TopDevelopers",
    logo: TopDevelopers,
    link: "https://www.topdevelopers.co/profile/elite-web-solutions",
  },
];

export default function Reviews() {
  return (
    <Row className="review-flex">
      {reviews.map((r, i) => (
        <Col key={i} className="col-3">
          <a href={r.link} target="_blank" rel="noreferrer">
            <div className="review-item">
              <div className="d-flex gap-1 align-items-center">
                <img className="icon" src={star.src} alt="Review Icon" />
                <p className="h5 mb-0 text-white">{r.rating}</p>
              </div>
              <img className="review-logo" src={r.logo.src} alt={r.source} />
            </div>
          </a>
        </Col>
      ))}
    </Row>
  );
}
