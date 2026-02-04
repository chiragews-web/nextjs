import React from "react";
import "./footer.css";
import { Container, Row, Col } from "react-bootstrap";
// import { NavLink } from "react-router-dom";
import Reviews from "../Global/Reviews";

import usa_flag from "../../assets/footer/usa-flag.svg";
import india_flag from "../../assets/footer/Flag_of_India.png";
import facebook from "../../assets/footer/facebook.svg";
import instagram from "../../assets/footer/instagram.svg";
import linkedin from "../../assets/footer/linkedin.svg";
import webflow from "../../assets/footer/clutch-top-webflow-developers.svg";
import webdeveloper from "../../assets/footer/clutch-top-web-developers.svg";
// import x_logo from "../../assets/footer/x_logo.svg";
// import Whatsapp from "../../assets/footer/Whatsapp.svg";
// import User from "../../assets/footer/User.svg";

function Footer() {
  return (
    <>
      <footer className="site-footer border">
        <Container fluid="lg">
          <Row>
            <Col xxl={4} lg={3} className="footer-col">
              <div className="footercontact">
                <ul>
                  <li className="text-white">
                    Mail Us<br></br>
                    <a
                      href="mailto:contact@elitewebsolutions.co"
                      target="_blank"
                      rel="noreferrer"
                    >
                      contact@elitewebsolutions.co
                    </a>
                  </li>
                  <li className="text-white d-md-none d-block">
                    Call Us<br></br>
                    <a href="/contact">Book a Call Now</a>
                  </li>
                </ul>
                <p className="text-white mb-2 d-md-none d-block">Services</p>
                <ul className="d-md-none d-block">
                  <li className="text-white">
                    <a href="/wordpress-development-company/">
                      WordPress Development
                    </a>
                  </li>
                  <li className="text-white">
                    <a href="/react-js-development-services/">
                      React JS Development
                    </a>
                  </li>
                  <li className="text-white">
                    <a href="/ui-ux-design-services/">UI UX Design</a>
                  </li>
                  <li className="text-white">
                    {" "}
                    <a href="/woocommerce-development-services/">
                      WooCommerce Development
                    </a>
                  </li>
                  <li className="text-white">
                    <a href="/webflow-development-services/">
                      Webflow Development
                    </a>
                  </li>
                  <li className="text-white">
                    <a href="/wix-development-services/">Wix Development</a>
                  </li>
                  <li className="text-white">
                    <a href="/shopify-development-services/">
                      Shopify Development
                    </a>
                  </li>
                  <li className="text-white">
                    <a href="/lms-development-company/">LMS Development</a>
                  </li>
                  <li className="text-white">
                    <a href="/react-native-development-services/">
                      React Native Development
                    </a>
                  </li>
                  <li className="text-white">
                    <a href="/node-js-development-services/">
                      Node.js Development
                    </a>
                  </li>
                </ul>
                <div className="social">
                  <ul className="social-icons">
                    <li>
                      <a
                        href="https://www.linkedin.com/company/elite-websolutions/"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img src={linkedin.src} alt="Linkedin" />
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.facebook.com/elitewebsolutions1"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img src={facebook.src} alt="Facebook" />
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://instagram.com/elitewebsolutions_?igshid=YmMyMTA2M2Y="
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img src={instagram.src} alt="Instagram" />
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="clutch-logo d-flex gap-4">
                  <a
                    href="https://clutch.co/profile/elite-web-solutions?utm_source=clutch_top_company_badge&utm_medium=image_embed%22+title%3D&badge=73130"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img src={webdeveloper.src} alt="Clutch web developer" />
                  </a>

                  <a
                    href="https://clutch.co/profile/elite-web-solutions?utm_source=clutch_top_company_badge&utm_medium=image_embed%22+title%3D&badge=73130"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img src={webflow.src} alt="Clutch Webflow Developer" />
                  </a>
                </div>
              </div>
            </Col>
            <Col
              lg={2}
              className="footer-col d-md-block d-none mt-lg-0 mt-md-5 mt-4 "
            >
              <div className="footercontact">
                <ul>
                  <li className="text-white">
                    Call Us<br></br>
                    <a className="text-decoration-underline" href="/contact">
                      Book a Call Now
                    </a>
                  </li>
                </ul>
              </div>
            </Col>
            <Col
              xxl={2}
              lg={3}
              className="footer-col d-md-block d-none mt-lg-0 mt-md-5 mt-4 "
            >
              <div className="footercontact">
                <p className="text-white mb-2">Services</p>
                <ul>
                  <li className="text-white">
                    <a href="/wordpress-development-company/">
                      WordPress Development
                    </a>
                  </li>
                  <li className="text-white">
                    <a href="/react-js-development-services/">
                      React JS Development
                    </a>
                  </li>
                  <li className="text-white">
                    <a href="/ui-ux-design-services/">UI UX Design</a>
                  </li>
                  <li className="text-white">
                    {" "}
                    <a href="/woocommerce-development-services/">
                      WooCommerce Development
                    </a>
                  </li>
                  <li className="text-white">
                    <a href="/webflow-development-services/">
                      Webflow Development
                    </a>
                  </li>
                  <li className="text-white">
                    <a href="/wix-development-services/">Wix Development</a>
                  </li>
                  <li className="text-white">
                    <a href="/shopify-development-services/">
                      Shopify Development
                    </a>
                  </li>
                  <li className="text-white">
                    <a href="/lms-development-company/">LMS Development</a>
                  </li>
                  <li className="text-white">
                    <a href="/react-native-development-services/">
                      React Native Development
                    </a>
                  </li>
                  <li className="text-white">
                    <a href="/node-js-development-services/">
                      Node.js Development
                    </a>
                  </li>
                </ul>
              </div>
            </Col>
            <Col lg={4} className="footer-col mt-lg-0 mt-md-5 mt-4">
              <div className="footercontact">
                <ul>
                  <li className="text-white location">
                    Find Us
                    <a
                      href="https://www.google.com/maps/dir//Huntington+Dr,+Murfreesboro,+TN+37130/@35.8632245,-86.3779161,17z/data=!4m8!4m7!1m0!1m5!1m1!1s0x8864077f9c19aa03:0x3c7dc50919704dd1!2m2!1d-86.3779161!2d35.8632245"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <div className="d-flex align-items-center gap-2 text-white">
                        <img src={usa_flag.src} alt="Usa Flag" />
                        USA
                      </div>
                      <span>
                        2615, Medical Center, Parkway Suite 1560, Murfreesboro
                        Tennessee, US - 37129
                      </span>
                    </a>
                    <a
                      href="https://www.google.com/maps/dir//Shivalik+Shilp,+Iskcon+Cross+Rd,+Sanidhya,+Ahmedabad,+Gujarat+380015/@23.027029,72.5037668,17z/data=!4m9!4m8!1m0!1m5!1m1!1s0x395e9b398e5880f1:0x32614b29d1226274!2m2!1d72.5063417!2d23.0270241!3e0?entry=ttu"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <div className="d-flex align-items-center gap-2 text-white">
                        <img src={india_flag.src} alt="Usa Flag" />
                        IN
                      </div>
                      <span>
                        1111, Shivalik Shilp, Iskcon Cross Road, S.G Highway,
                        Ahmedabad, Gujarat - 380015
                      </span>
                    </a>
                  </li>
                </ul>
                <div className="review">
                  <Reviews />
                </div>
              </div>
            </Col>
          </Row>
          <Row className="d-none">
            <Col className="footer-col">
              <p className="h6 text-white">Services</p>
              <div className="footerlinks">
                <ul>
                  <li>
                    <a href="/">DevOps</a>
                  </li>
                  <li>
                    <a href="/">Quality Assurance</a>
                  </li>
                  <li>
                    <a href="/">Web Development</a>
                  </li>
                  <li>
                    <a href="/">Database Development</a>
                  </li>
                  <li>
                    <a href="/">Front End Development</a>
                  </li>
                  <li>
                    <a href="/">Mobile Development</a>
                  </li>
                  <li>
                    <a href="/">Web Design</a>
                  </li>
                  <li>
                    <a href="/">Back End Development Services</a>
                  </li>
                  <li>
                    <a href="/">Business Intelligence Services</a>
                  </li>
                </ul>
              </div>
            </Col>
            <Col className="footer-col">
              <p className="h6 text-white">Technologies </p>
              <div className="footerlinks">
                <ul>
                  <li>
                    <a href="/">Software Development</a>
                  </li>
                  <li>
                    <a href="/">Web Application Development</a>
                  </li>
                  <li>
                    <a href="/">Web Development</a>
                  </li>
                </ul>
              </div>
            </Col>
            <Col className="footer-col">
              <p className="h6 text-white">Industries </p>
              <div className="footerlinks">
                <ul>
                  <li>
                    <a href="/">Finance Software</a>
                  </li>
                  <li>
                    <a href="/">Logistics</a>
                  </li>
                  <li>
                    <a href="/">Artificial Intelligence</a>
                  </li>
                </ul>
              </div>
            </Col>
            <Col className="footer-col mt-lg-0 mt-md-5">
              <p className="h6 text-white">Solutions </p>
              <div className="footerlinks">
                <ul>
                  <li>
                    <a href="/">Collaboration Models</a>
                  </li>
                  <li>
                    <a href="/">Hire</a>
                  </li>
                  <li>
                    <a href="/">Solutions</a>
                  </li>
                </ul>
              </div>
            </Col>
            <Col className="footer-col mt-lg-0 mt-md-5">
              <p className="h6 text-white">Contacts </p>
              <div className="footercontact">
                <ul>
                  <li className="text-white">
                    Mail Us<br></br>
                    <a href="mailto:contact@elitewebsolutions.co">
                      contact@elitewebsolutions.co
                    </a>
                  </li>
                  <li className="text-white">
                    Call Us<br></br>
                    <a href="/">Book a Call Now</a>
                  </li>
                  <li className="text-white location">
                    Find Us
                    <a
                      href="https://www.google.com/maps/dir//Huntington+Dr,+Murfreesboro,+TN+37130/@35.8632245,-86.3779161,17z/data=!4m8!4m7!1m0!1m5!1m1!1s0x8864077f9c19aa03:0x3c7dc50919704dd1!2m2!1d-86.3779161!2d35.8632245"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <div className="d-flex align-items-center gap-2 text-white">
                        <img src={usa_flag.src} alt="Usa Flag" />
                        USA
                      </div>
                      <span>
                        2615, Medical Center, Parkway Suite 1560, Murfreesboro
                        Tennessee, US - 37129
                      </span>
                    </a>
                    <a
                      href="https://www.google.com/maps/dir//Shivalik+Shilp,+Iskcon+Cross+Rd,+Sanidhya,+Ahmedabad,+Gujarat+380015/@23.027029,72.5037668,17z/data=!4m9!4m8!1m0!1m5!1m1!1s0x395e9b398e5880f1:0x32614b29d1226274!2m2!1d72.5063417!2d23.0270241!3e0?entry=ttu"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <div className="d-flex align-items-center gap-2 text-white">
                        <img src={india_flag.src} alt="Usa Flag" />
                        IN
                      </div>
                      <span>
                        1111, Shivalik Shilp, Iskcon Cross Road, S.G Highway,
                        Ahmedabad, Gujarat - 380015
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </Col>
          </Row>
          <div className="footer-bottom">
            <div className="footer-copyright text-center">
              <p className="copyright mb-0">
                Copyright © {new Date().getFullYear()} Elite Web Solutions. All
                Rights Reserved.
              </p>
            </div>
            {/* <Col lg={6} className="Privacylinks">
              <ul className="footerPrivacylinks d-flex align-items-center justify-content-lg-end justify-content-center gap-3 mb-0">
                <li>
                  <a href="/">Privacy Policy</a>
                </li>
                <li>
                  <a href="/">Terms of Service</a>
                </li>
                <li>
                  <a href="/">Security Policy</a>
                </li>
              </ul>
            </Col> */}
            {/* <Col lg={3} md={6} className="review">
              <Reviews />
            </Col> */}
            {/* <Col lg={3} md={6} className="social">
              <ul className="social-icons">
                <li>
                  <a
                    href="https://www.linkedin.com/company/elite-websolutions/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img src={linkedin} alt="Linkedin" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/elitewebsolutions1"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img src={facebook} alt="Facebook" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com/elitewebsolutions_?igshid=YmMyMTA2M2Y="
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img src={instagram} alt="Instagram" />
                  </a>
                </li>
                <li className="d-none">
                  <a href="/" target="_blank" rel="noreferrer">
                    <img src={x_logo} alt="X Logo" />
                  </a>
                </li>
                <li className="d-none">
                  <a href="/" target="_blank" rel="noreferrer">
                    <img src={User} alt="User" />
                  </a>
                </li>
                <li className="d-none">
                  <a href="/" target="_blank" rel="noreferrer">
                    <img src={Whatsapp} alt="Whatsapp" />
                  </a>
                </li>
              </ul>
            </Col> */}
          </div>
        </Container>
      </footer>
    </>
  );
}

export default Footer;
