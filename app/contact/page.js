import ContactPageClient from "../../components/pages/ContactPageClient";
import { getContact } from "../../lib/contentful";

export const metadata = {
  title: "Request a Free Quote for your Project Today!",
  description:
    "Looking for top-notch web design and development service providers? Our skilled team creates converting, and responsive websites. Choose our web design and app development services for exceptional results!",
};

export const revalidate = 300;

export default async function ContactPage() {
  const contact = await getContact();
  return <ContactPageClient contact={contact} />;
}
