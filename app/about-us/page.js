import BodyClass from "../../components/BodyClass";
import AboutPageClient from "../../components/pages/AboutPageClient";
import { getAbout, getHome } from "../../lib/contentful";

export const metadata = {
  title: "About",
  description:
    "Drive Business Success with Cutting-Edge Web Development Expertise - Creating Engaging Online Experiences for Businesses.",
};

export const revalidate = 300;

export default async function AboutPage() {
  const [about, home] = await Promise.all([getAbout(), getHome()]);

  return (
    <>
      <BodyClass className="page-about light-header" />
      <AboutPageClient about={about} home={home} />
    </>
  );
}
