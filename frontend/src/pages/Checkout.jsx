
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  ShoppingBag,
  User,
  Phone,
  CheckCircle,
  X,
} from "lucide-react";
import { useCart } from "../CartContext";

const ADMIN_WHATSAPP = "917909373707";

const deliveryLocations = {
  "492001": "Raipur",
  "490001": "Bhilai",
  "491001": "Durg",
  "495001": "Bilaspur",
  "495677": "Korba",
  "496001": "Raigarh",
  "491441": "Rajnandgaon",
  "494001": "Jagdalpur",
  "497001": "Ambikapur",
  "493773": "Dhamtari",
  "493445": "Mahasamund",
  "494334": "Kanker",
  "495668": "Janjgir",
  "491995": "Kawardha",
  "491226": "Balod",
  "491335": "Bemetara",
  "493332": "Baloda Bazar",
  "495671": "Champa",
  "493221": "Birgaon",
  "493441": "Arang",
  "493661": "Abhanpur",
  "493881": "Gobra Nawapara",
  "493114": "Tilda-Neora",
  "493225": "Kharora",
  "492101": "Mandir Hasaud",
  "493111": "Dharsiwa",
  "492015": "Mana Camp",
  "492003": "Urla",
  "492018": "Naya Raipur / Atal Nagar",
};

function Checkout() {
  const { cartItems, cartTotal } = useCart();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    landmark: "",
    pincode: "",
  });

  const [showConfirmation, setShowConfirmation] = useState(false);
  const [error, setError] = useState("");

  const selectedCity = deliveryLocations[formData.pincode] || "";

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "pincode") {
      const cleanValue = value.replace(/\D/g, "").slice(0, 6);
      setFormData((prev) => ({ ...prev, pincode: cleanValue }));
    } else if (name === "phone") {
      const cleanValue = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, phone: cleanValue }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim() ||
      !formData.pincode.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (formData.phone.length !== 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!selectedCity) {
      setError(
        "Sorry, Vayurdham currently does not deliver to this PIN code."
      );
      return;
    }

    setShowConfirmation(true);
  };

  const openWhatsApp = () => {
    const orderDetails = cartItems
      .map(
        (item, index) =>
          `${index + 1}. ${item.name}
Pack Size: ${item.weight}
Quantity: ${item.quantity}
Price per pack: Rs. ${item.price}
Subtotal: Rs. ${item.price * item.quantity}`
      )
      .join("\n\n");

    const message = `*NEW ORDER - VAYURDHAM*

*CUSTOMER DETAILS*
Name: ${formData.name}
Mobile: ${formData.phone}

*DELIVERY ADDRESS*
${formData.address}
Landmark: ${formData.landmark || "Not provided"}
City: ${selectedCity}
PIN Code: ${formData.pincode}
State: Chhattisgarh

*ORDER DETAILS*
${orderDetails}

*ORDER TOTAL: Rs. ${cartTotal}*

Delivery charges: To be confirmed by Vayurdham.

Please confirm the order and delivery charges.`;

    const whatsappURL = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
    setShowConfirmation(false);
  };

  if (cartItems.length === 0) {
    return (
      <main className="min-h-[65vh] bg-[#faf7f1] px-5 py-20 text-center text-[#4a3020]">
        <ShoppingBag size={48} className="mx-auto mb-5 text-[#9b795d]" />
        <h1 className="font-serif text-3xl">Your cart is empty</h1>
        <p className="mt-3 text-sm text-[#806d5d]">
          Add some products before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-block bg-[#60341f] px-8 py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#402315]"
        >
          Explore Products
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf7f1] px-4 py-12 text-[#4a3020] sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/cart"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#806d5d] transition hover:text-[#60341f]"
        >
          <ArrowLeft size={17} />
          Back to Cart
        </Link>

        <div className="mb-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[3px] text-[#a17b58]">
            Almost there
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl">
            Checkout
          </h1>
          <p className="mt-3 text-sm text-[#806d5d]">
            Enter your details to place your Vayurdham order.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <form onSubmit={handleSubmit} className="space-y-8">
            <section className="border border-[#e8ded0] bg-white p-6 sm:p-8">
              <div className="mb-7 flex items-center gap-3">
                <User className="text-[#98704e]" size={21} />
                <h2 className="font-serif text-2xl">
                  Customer Information
                </h2>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full border border-[#e4d9ca] bg-[#fdfbf8] px-4 py-3 text-sm outline-none focus:border-[#98704e]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider">
                    Mobile Number *
                  </label>
                  <div className="flex border border-[#e4d9ca] bg-[#fdfbf8] focus-within:border-[#98704e]">
                    <span className="flex items-center border-r border-[#e4d9ca] px-4 text-sm text-[#806d5d]">
                      +91
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      required
                      className="w-full bg-transparent px-4 py-3 text-sm outline-none"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="border border-[#e8ded0] bg-white p-6 sm:p-8">
              <div className="mb-7 flex items-center gap-3">
                <MapPin className="text-[#98704e]" size={21} />
                <h2 className="font-serif text-2xl">
                  Delivery Address
                </h2>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider">
                    Complete Address *
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House number, street, area..."
                    rows={3}
                    required
                    className="w-full resize-none border border-[#e4d9ca] bg-[#fdfbf8] px-4 py-3 text-sm outline-none focus:border-[#98704e]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider">
                    Landmark (Optional)
                  </label>
                  <input
                    type="text"
                    name="landmark"
                    value={formData.landmark}
                    onChange={handleChange}
                    placeholder="Nearby landmark"
                    className="w-full border border-[#e4d9ca] bg-[#fdfbf8] px-4 py-3 text-sm outline-none focus:border-[#98704e]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider">
                    PIN Code *
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="Enter 6-digit PIN code"
                    maxLength={6}
                    required
                    className="w-full border border-[#e4d9ca] bg-[#fdfbf8] px-4 py-3 text-sm outline-none focus:border-[#98704e]"
                  />

                  {formData.pincode.length === 6 && (
                    <div className="mt-3">
                      {selectedCity ? (
                        <p className="flex items-center gap-2 text-sm font-medium text-green-700">
                          <CheckCircle size={17} />
                          Delivery available in {selectedCity}, Chhattisgarh
                        </p>
                      ) : (
                        <p className="text-sm font-medium text-red-600">
                          Sorry, delivery is not available at this PIN code.
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div className="border border-[#e8ded0] bg-[#faf7f1] p-4">
                  <p className="text-xs leading-6 text-[#806d5d]">
                    <strong className="text-[#60341f]">
                      Delivery availability:
                    </strong>{" "}
                    Vayurdham currently delivers only to selected locations
                    in Chhattisgarh. Please enter an approved PIN code to
                    continue.
                  </p>
                </div>
              </div>
            </section>

            {error && (
              <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-[#60341f] px-8 py-4 text-xs font-semibold uppercase tracking-[2px] text-white transition hover:bg-[#402315]"
            >
              Review & Confirm Order
            </button>
          </form>

          <aside className="h-fit border border-[#e8ded0] bg-white p-6 sm:p-8 lg:sticky lg:top-28">
            <div className="mb-7 flex items-center gap-3">
              <ShoppingBag className="text-[#98704e]" size={21} />
              <h2 className="font-serif text-2xl">Your Order</h2>
            </div>

            <div className="space-y-5">
              {cartItems.map((item) => (
                <div
                  key={`${item.productId}-${item.weight}`}
                  className="flex justify-between gap-4 border-b border-[#eee6dc] pb-5"
                >
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold">{item.name}</h3>
                    <p className="mt-1 text-xs text-[#806d5d]">
                      {item.weight} × {item.quantity}
                    </p>
                  </div>
                  <p className="whitespace-nowrap text-sm font-semibold">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 space-y-4 text-sm">
              <div className="flex justify-between text-[#806d5d]">
                <span>Items</span>
                <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
              </div>

              <div className="flex justify-between text-[#806d5d]">
                <span>Subtotal</span>
                <span>₹{cartTotal.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between text-[#806d5d]">
                <span>Delivery Charges</span>
                <span className="text-xs">Confirmed by admin</span>
              </div>

              <div className="flex justify-between border-t border-[#e8ded0] pt-5 text-lg font-semibold">
                <span>Total</span>
                <span>₹{cartTotal.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="mt-7 bg-[#faf7f1] p-4">
              <p className="text-xs leading-6 text-[#806d5d]">
                Your order will be shared with Vayurdham through WhatsApp.
                Delivery charges will be confirmed by the team.
              </p>
            </div>
          </aside>
        </div>
      </div>

      {showConfirmation && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4 py-6">
          <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto bg-[#fffdf9] p-6 shadow-2xl sm:p-9">
            <button
              type="button"
              onClick={() => setShowConfirmation(false)}
              aria-label="Close confirmation"
              className="absolute right-5 top-5 text-[#806d5d] hover:text-[#60341f]"
            >
              <X size={21} />
            </button>

            <div className="mb-5 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#f0e8dc] text-[#60341f]">
                <CheckCircle size={29} />
              </div>
              <h2 className="font-serif text-3xl">Confirm Your Order</h2>
              <p className="mt-2 text-sm text-[#806d5d]">
                Please review your details before continuing.
              </p>
            </div>

            <div className="space-y-3 border-y border-[#e8ded0] py-5 text-sm">
              <p><strong>Name:</strong> {formData.name}</p>
              <p><strong>Mobile:</strong> +91 {formData.phone}</p>
              <p><strong>Address:</strong> {formData.address}</p>
              {formData.landmark && (
                <p><strong>Landmark:</strong> {formData.landmark}</p>
              )}
              <p><strong>City:</strong> {selectedCity}</p>
              <p><strong>PIN Code:</strong> {formData.pincode}</p>
              <p className="border-t border-[#eee6dc] pt-4 text-base font-semibold">
                Order Total: ₹{cartTotal.toLocaleString("en-IN")}
              </p>
            </div>

            <p className="my-5 text-xs leading-6 text-[#806d5d]">
              Tapping the button will open WhatsApp with your order details
              pre-filled. Please review the message and manually tap Send
              in WhatsApp to submit your order.
            </p>

            <button
              type="button"
              onClick={openWhatsApp}
              className="w-full bg-[#60341f] px-5 py-4 text-xs font-semibold uppercase tracking-[1.5px] text-white transition hover:bg-[#402315]"
            >
              Confirm & Continue to WhatsApp
            </button>

            <button
              type="button"
              onClick={() => setShowConfirmation(false)}
              className="mt-3 w-full py-3 text-xs font-semibold uppercase tracking-widest text-[#806d5d] hover:text-[#60341f]"
            >
              Go Back & Edit
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default Checkout;
