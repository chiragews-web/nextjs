// src/components/Global/ContactForm.js
import React from "react";
import { contacts, heading } from "./Content";
import EwsContactForm from "../Global/Form";
import "./../Contact/contact.css";

export default function ContactForm() {
  // 👉 Find the email contact from shared contacts
  const emailContact = contacts.find((c) => c.title === "Email Us");

  return (
    <div className="contact-form ms-auto">
      <p className="h5 mb-3">{heading}</p>

      <div className="contact-icon-list">
        {emailContact && (
          <p className="mb-0 text-dark fs-16">
            Mail us at
            <br />
            <a href={emailContact.href} target="_blank" rel="noreferrer">
              {emailContact.text}
            </a>
          </p>
        )}

        {/* Contact icons */}
        <div className="contact-icon">
          {contacts.map((c) => (
            <React.Fragment key={c.title}>
              <a href={c.href} target="_blank" rel="noreferrer">
                <img src={c.icon.src} alt={c.title} />
              </a>
            </React.Fragment>
          ))}
        </div>
      </div>
      <p className="contact-divider">OR</p>
      <EwsContactForm />

      {/* JotForm */}
      {/* <iframe
        id="JotFormIFrame-243622431069453"
        title="EWS Form"
        onLoad={() => window.parent.scrollTo(0, 0)}
        allow="geolocation; microphone; camera; fullscreen"
        src="https://form.jotform.com/243622431069453"
        frameBorder="0"
        style={{
          minWidth: "100%",
          maxWidth: "100%",
          height: "710px",
          border: "none",
        }}
        scrolling="yes"
      /> */}
    </div>
  );
}
