// src/components/Global/Content.js
import Teams from "../../assets/header/teams.svg";
import Email from "../../assets/header/email_icon.svg";
import Whatsapp from "../../assets/images/Whatsapp_Icon.png";
import UsaFlag from "../../assets/images/call-icon.svg";

import UpworkDark from "../../assets/review-logos/Upwork.svg";
import UpworkLight from "../../assets/review-logos/UpworkLight.svg";
import ISO9001 from "../../assets/review-logos/NDA.png";
import Insurance from "../../assets/review-logos/insurance.svg";
import GDPR from "../../assets/review-logos/gdpr.svg";
import Clutch from "../../assets/review-logos/clutch.svg";
import case_Image from "../../assets/images/Case_Studies.png";

// Shared heading
export const heading = "Let's Discuss Your Project!";
export const formHeading = "Tell us about your project.";

// Shared contacts
export const contacts = [
  {
    title: "Teams",
    text: "Elite Web Solutions",
    icon: Teams,
    href: "https://teams.microsoft.com/l/chat/0/0?users=vishal@elitewebsolutions.co",
    class: "teams",
    target: "_blank",
  },
  {
    title: "Email Us",
    text: "contact@elitewebsolutions.co",
    icon: Email,
    href: "mailto:contact@elitewebsolutions.co",
    class: "email",
    target: "_blank",
  },
  {
    title: "Whatsapp Us",
    text: "+91 96025 03389",
    icon: Whatsapp,
    href: "https://wa.me/919602503389",
    class: "whatsapp",
    target: "_blank",
  },
  {
    title: "Call Us",
    text: "+1 615-588-9596",
    icon: UsaFlag,
    href: "tel:+16155889596",
    class: "contact",
  },
];

export const reviewLogos = [
  {
    id: "upwork",
    title: "Security in Accordance to",
    iconDark: UpworkDark,
    iconLight: UpworkLight,
    subtext: "upwork",
  },
  {
    id: "iso9001",
    title: "Quality in Accordance to",
    icon: ISO9001,
    subtext: "ISO 9001:2015",
  },
  {
    id: "insurance",
    title: "Insurance",
    icon: Insurance,
    subtext: "Coverage",
  },
  {
    id: "gdpr",
    title: "100%",
    icon: GDPR,
    subtext: "GDPR Compliance",
  },
  {
    id: "clutch",
    title: "Reviewed on",
    icon: Clutch,
    subtext: "35 Reviews",
  },
];

// Let’s Work Together Content

export const workheading = "Let’s Work Together";
export const workdescription =
  "Elevating brands with strategic design, innovation, and impactful digital experiences.";

export const Work = [
  {
    title: "Clients",
    number: "192",
    sign: "+",
    description:
      "We’ve partnered with over 200 visionary clients, crafting unique brand identities and digital experiences that drive growth and lasting impact.",
  },
  {
    title: "Projects",
    number: "288",
    sign: "+",
    description:
      "From branding to product design, we’ve successfully delivered 300+ creative projects, transforming ideas into powerful, results-driven solutions.",
  },
  {
    title: "Happy Clients",
    number: "96",
    sign: "%",
    description:
      "Client satisfaction is our priority—every project is executed with precision, creativity, and a commitment to delivering outstanding results.",
  },
  {
    title: "Creativity",
    number: "106",
    sign: "%",
    description:
      "We go beyond expectations, bringing 110% creativity to every project, ensuring bold, innovative, and standout designs for our clients.",
  },
];

// Calendly Content

export const calendlyHeading = "CALENDLY";
export const calendlysubHeading =
  "Want to Achieve Your Goals? Book Your Call Now!";
export const calendlyIframe =
  '<iframe src="https://calendly.com/elitewebsolutions/30min" width="100%" height="100%" frameBorder="0"></iframe>';

// Case Studies Content

export const caseHeading = "CASE STUDIES";
export const caseSubHeading = "Our Proven Track Record";
export const caseDescription = (
  <>
    We’ve successfully delivered{" "}
    <a
      href="https://elitewebsolutions.co/wordpress-development-company/"
      target="_blank"
      rel="noopener noreferrer"
    >
      WordPress development
    </a>{" "}
    projects for a wide range of clients. Here are a few examples:
  </>
);

export const caseImage = case_Image;

export const caseCounter = [
  {
    sign: "+",
    number: "30",
    signAfter: "%",
    description:
      "Increased traffic by over 30% with WordPress SEO and custom theme development.",
  },
  {
    sign: "+",
    number: "10",
    signAfter: "%",
    description:
      "Boosted sales with high-performing eCommerce websites built on WooCommerce.",
  },
  {
    sign: "-",
    number: "5",
    signAfter: "sec",
    description:
      "Improved website speed and performance optimization for a seamless customer experience.",
  },
];
