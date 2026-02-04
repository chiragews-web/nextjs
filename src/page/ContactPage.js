import React, { useEffect, useState } from "react";
import useContentful from "../useContentful";
import { Helmet } from "react-helmet-async";
import ContactLanding from "../components/Contact/ContactLanding";
import Location from "../components/Contact/Location";
import Testimonials from "../components/Home/Testimonials";

function ContactPage({ metaContact, descContact }) {
  const [contact, setContact] = useState({ items: [] });
  const [testimonials] = useState(null);
  const { getContact } = useContentful();

  useEffect(() => {
    getContact().then((res) => setContact(res));
  }, [getContact]);

  return (
    <>
      <Helmet>
        <title>{metaContact}</title>
        <meta name="description" content={descContact} />
      </Helmet>

      <main className="site-main">
        <ContactLanding contact={contact} />
        <Location contact={contact} />
        <Testimonials data={testimonials} />
      </main>
    </>
  );
}

export default ContactPage;
