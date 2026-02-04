import "../src/assets/fonts/font.css";
import "../src/index.css";

import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../src/components/Global/style.css";
import "../src/css/blog.css";
import "../src/components/Home/Home.css";
import "../src/css/responsive.css";

import ClientLayout from "../components/ClientLayout";

export const metadata = {
  title: {
    default: "Elite Web Solutions",
    template: "%s | Elite Web Solutions",
  },
  description:
    "Custom web design, development, UI/UX and SEO services for businesses worldwide.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
