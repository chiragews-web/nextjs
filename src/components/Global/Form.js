"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    description: "",
    services: [],
  });
  const [message] = useState("");
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value, checked } = e.target;
    if (name === "services") {
      // Handle multiple services
      setFormData((prevData) => {
        const updatedServices = checked
          ? [...prevData.services, value]
          : prevData.services.filter((service) => service !== value);
        return { ...prevData, services: updatedServices };
      });
    } else {
      // Handle other fields (name, email, etc.)
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  // Form submission handler
  const handleSubmit = (event) => {
    event.preventDefault();

    const myForm = event.target;
    const formData = new FormData(myForm);

    // Handle multiple checkbox values for services
    const services = formData.getAll("services");
    formData.delete("services");
    formData.append("services", services.join(", "));

    console.log(
      "Form Data being submitted:",
      Object.fromEntries(formData.entries()),
    );

    // Check if running on localhost (development mode)
    if (window.location.hostname === "localhost") {
      console.log(
        "🚀 Development Mode: Form data logged above. Deploy to Netlify to test actual submission.",
      );
      alert(
        "Development Mode: Check for form data. Deploy to Netlify to test actual submission.",
      );
      // Reset form in development
      setFormData({
        name: "",
        email: "",
        phone: "",
        description: "",
        services: [],
      });
      return;
    }

    // Production: Submit to Netlify
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(formData).toString(),
    })
      .then(() => {
        router.push("/thank-you");
        console.log("Form successfully submitted to Netlify");
        // Redirect to thank you page

        // alert("Thank you! Your form has been submitted successfully.");
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          description: "",
          services: [],
        });
        // Optionally, redirect to a thank you page
        // window.location.href = "/thank-you";
      })
      .catch((error) => {
        console.error("Error submitting form:", error);
        alert("Error submitting the form. Please try again.");
      });
  };

  return (
    <div className="form-container">
      <p className="h5 d-md-block d-none">Tell us about your project.</p>
      <form
        name="contact"
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="form-name" value="contact" />
        <p style={{ display: "none" }}>
          <label>
            Don’t fill this out if you’re human: <input name="bot-field" />
          </label>
        </p>

        {/* Form fields */}
        <div className="form-group name">
          <input
            className="form-control"
            type="text"
            name="name"
            placeholder="Your Name *"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group email">
          <input
            className="form-control"
            type="email"
            name="email"
            placeholder="Your Email *"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group number">
          <input
            className="form-control"
            type="tel"
            name="phone"
            placeholder="Your Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className="form-group textarea">
          <textarea
            className="form-control"
            name="description"
            placeholder="Describe Your Project Idea"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Looking for</label>
          <div className="checkbox-group">
            {[
              "Custom Website Development",
              "E-commerce Development",
              "Plugin Development",
              "Mobile App Development",
              "SEO Services",
              "Maintenance and Support",
            ].map((service, index) => (
              <label key={index}>
                <input
                  type="checkbox"
                  name="services"
                  value={service}
                  checked={formData.services.includes(service)}
                  onChange={handleChange}
                />
                {service}
              </label>
            ))}
          </div>
        </div>
        <div className="submit-flex">
          <div className="form-content">
            <p>
              <span className="h3 text-blue">100%</span>
              <br></br>Secure and Confidential.
            </p>
            <p>
              This site is protected by reCAPTCHA and the Google Privacy Policy
              and Terms of Service apply.
            </p>
          </div>
          <div className="submit-button">
            <button type="submit" className="button">
              Submit For Consultation
            </button>
          </div>
        </div>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default ContactForm;
