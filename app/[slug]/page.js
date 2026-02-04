import { notFound } from "next/navigation";
import BodyClass from "../../components/BodyClass";
import ServiceDetailPageClient from "../../components/pages/ServiceDetailPageClient";
import {
  getServiceDetail,
  getIndustriesServe,
} from "../../lib/contentful";
import { ALLOWED_SERVICE_SLUGS } from "../../lib/serviceSlugs";

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const { slug } = await params;

  if (!ALLOWED_SERVICE_SLUGS.includes(slug)) {
    return { title: "404" };
  }

  const items = await getServiceDetail(slug);
  const serviceDetail = items?.[0];

  if (!serviceDetail) {
    return { title: "404" };
  }

  const { metaTitle, metaDescription } = serviceDetail.fields;
  const canonicalUrl = `https://elitewebsolutions.co/${slug}/`;

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: { canonical: canonicalUrl },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;

  if (!ALLOWED_SERVICE_SLUGS.includes(slug)) {
    notFound();
  }

  const [serviceItems, industriesData] = await Promise.all([
    getServiceDetail(slug),
    getIndustriesServe(),
  ]);

  const serviceDetail = serviceItems?.[0];
  if (!serviceDetail) {
    notFound();
  }

  const showTestimonials = Boolean(serviceDetail?.fields?.displayTestimonials);
  const showIndustriesServe = Boolean(
    serviceDetail?.fields?.displayTestimonials
  );

  const breadcrumbSchema = serviceDetail.fields.breadcrumb_schema;

  return (
    <>
      <BodyClass className={`service-detail ${serviceDetail.fields.slug}`} />
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />
      )}

      <ServiceDetailPageClient
        serviceDetail={serviceDetail}
        industriesServe={industriesData}
        showTestimonials={showTestimonials}
        showIndustriesServe={showIndustriesServe}
      />
    </>
  );
}
