import ContactLanding from "../../src/components/Contact/ContactLanding";
import Location from "../../src/components/Contact/Location";
import Testimonials from "../../src/components/Home/Testimonials";

function ContactPageClient({ contact }) {
  return (
    <main className="site-main">
      <ContactLanding contact={contact} />
      <Location contact={contact} />
      <Testimonials data={null} />
    </main>
  );
}

export default ContactPageClient;
