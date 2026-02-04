import BodyClass from "../components/BodyClass";
import HomePageClient from "../components/pages/HomePageClient";
import { getHome } from "../lib/contentful";

export const metadata = {
  title: "Custom Web and Mobile App Development Company",
  description:
    "As the best web design and development company, our expertise spans across web design, website development, app development, LMS development, ecommerce solutions.",
};

export const revalidate = 300;

export default async function Page() {
  const home = await getHome();

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Elite Web Solutions",
    alternateName: "Elite Web Solutions",
    url: "https://elitewebsolutions.co/",
    logo: "https://elitewebsolutions.co/static/media/site-logo-light.713a498794fcbf11fb9e.png",
    sameAs: [
      "https://www.facebook.com/elitewebsolutions1",
      "https://instagram.com/elitewebsolutions_?igshid=YmMyMTA2M2Y=",
      "https://www.linkedin.com/company/elite-websolutions/",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org/",
    "@type": "WebSite",
    name: "Elite Web Solutions",
    url: "https://elitewebsolutions.co/",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://elitewebsolutions.co/{search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Elite Web Solutions",
    image: "https://elitewebsolutions.co/path-to-logo.png",
    description:
      "Elite Web Solutions delivers custom web design, development, UI/UX and SEO services to help businesses grow online.",
    url: "https://elitewebsolutions.co/",
    telephone: "+919602503389",
    email: "contact@elitewebsolutions.co",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1111 Shivalik Shilp Iskcon Cross Road, Sarkhej - Gandhinagar Hwy",
      addressLocality: "Ahmedabad, Gujarat",
      postalCode: "380058",
      addressCountry: "IN",
    },
    areaServed: "Global",
    priceRange: "$$$",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://elitewebsolutions.co/",
      },
    ],
  };

  return (
    <>
      <BodyClass className="home" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <HomePageClient home={home} />
    </>
  );
}
