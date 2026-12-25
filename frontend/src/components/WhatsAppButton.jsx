
import { MessageCircle } from "lucide-react";

function WhatsAppButton() {
  const phoneNumber = "917909373707";

  const message = encodeURIComponent(
    "Hello Vayurdham, I would like to know more about your products."
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Vayurdham on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110 hover:bg-[#20bd5a] sm:bottom-8 sm:right-8"
    >
      <MessageCircle size={29} fill="white" stroke="#25D366" />
    </a>
  );
}

export default WhatsAppButton;
