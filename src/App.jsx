import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductList from "./components/ProductList";
import ProductModal from "./components/ProductModal";
import ContactModal from "./components/ContactModal";
import FeedbackModal from "./components/FeedbackModal";
import Footer from "./components/Footer";

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isContactOpen, setContactOpen] = useState(false);
  const [isFeedbackOpen, setFeedbackOpen] = useState(false);

  const openModal = (product) => setSelectedProduct(product);
  const closeModal = () => setSelectedProduct(null);

  return (
    <div>
      {/* NAVBAR WITH BUTTON PROPS */}
      <Header
        openContact={() => setContactOpen(true)}
        openFeedback={() => setFeedbackOpen(true)}
      />

      {/* HERO SECTION */}
      <Hero />

      {/* PRODUCT LIST */}
      <ProductList openModal={openModal} />

      {/* FOOTER */}
      <Footer />

      {/* PRODUCT MODAL */}
      {selectedProduct && (
        <ProductModal product={selectedProduct} closeModal={closeModal} />
      )}

      {/* CONTACT MODAL */}
      {isContactOpen && (
        <ContactModal closeContact={() => setContactOpen(false)} />
      )}

      {/* FEEDBACK MODAL */}
      {isFeedbackOpen && (
        <FeedbackModal closeFeedback={() => setFeedbackOpen(false)} />
      )}
    </div>
  );
}
