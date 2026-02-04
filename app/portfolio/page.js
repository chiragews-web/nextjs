import BodyClass from "../../components/BodyClass";
import PortfolioPageClient from "../../components/pages/PortfolioPageClient";

export const metadata = {
  title: "Portfolio",
  description: "Our portfolio projects",
};

export default function PortfolioPage() {
  return (
    <>
      <BodyClass className="page-portfolio light-header" />
      <PortfolioPageClient />
    </>
  );
}
