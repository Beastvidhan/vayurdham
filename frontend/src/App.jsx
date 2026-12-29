
import { Routes, Route } from "react-router-dom";
import { CartProvider } from "./CartContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Recipes from "./pages/Recipes";
import Wellness from "./pages/Wellness";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Wishlist from "./pages/Wishlist";
import Policies from "./pages/Policies";

function App() {
  return (
    <CartProvider>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />

        {/* Individual Product Details */}
        <Route path="/product/:id" element={<ProductDetails />} />

        {/* Main Pages */}
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/wellness" element={<Wellness />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Cart, Wishlist and Checkout */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />

        {/* Policies */}
        <Route path="/shipping-policy" element={<Policies />} />
        <Route path="/return-policy" element={<Policies />} />
        <Route path="/privacy-policy" element={<Policies />} />
        <Route path="/terms" element={<Policies />} />

        {/* Fallback */}
        <Route path="*" element={<Home />} />
      </Routes>

      <Footer />

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />
    </CartProvider>
  );
}

export default App;
