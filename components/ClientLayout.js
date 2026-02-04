import { ToastContainer } from "react-toastify";
import Header from "../src/components/Header/Header";
import Footer from "../src/components/Footer/Footer";
import ScrollManager from "./ScrollManager";

function ClientLayout({ children }) {
  return (
    <>
      <ScrollManager />
      <Header />
      {children}
      <ToastContainer />
      <Footer />
    </>
  );
}

export default ClientLayout;
