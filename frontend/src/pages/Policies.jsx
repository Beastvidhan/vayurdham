
import { Link, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Truck,
  RefreshCcw,
  ShieldCheck,
  FileText,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const policies = {
  "/shipping-policy": {
    title: "Shipping Policy",
    subtitle: "Carefully packed. Delivered with care.",
    icon: Truck,
    intro:
      "At Vayurdham, we take care to pack and deliver your food products safely. Here's what you need to know about our delivery process.",
    sections: [
      {
        title: "Order Processing",
        content:
          "Orders are processed after successful placement and confirmation. Online payment orders are processed after payment confirmation, while Cash on Delivery orders are processed after order confirmation.",
      },
      {
        title: "Delivery Timeline",
        content:
          "We aim to deliver orders within approximately 3–5 days from dispatch. Actual delivery time may vary depending on your location, courier availability, weather and other unforeseen circumstances. Tracking details may be shared when available.",
      },
      {
        title: "Shipping Charges",
        content:
          "Applicable delivery or shipping charges will be communicated before the order is finally confirmed.",
      },
      {
        title: "Packaging & Handling",
        content:
          "We take reasonable care to pack our products properly to help protect their quality during transportation.",
      },
      {
        title: "Delivery Address",
        content:
          "Please provide your correct name, mobile number, complete address and PIN code. Vayurdham cannot be held responsible for delivery issues caused by incomplete or incorrect information.",
      },
      {
        title: "Damaged Packages & Delays",
        content:
          "If your package arrives damaged, contact Customer Care promptly and share clear photographs for verification. Approved damage complaints will be handled under our replacement policy. Delays may occur due to logistics, weather, holidays or other circumstances beyond our control.",
      },
    ],
  },

  "/return-policy": {
    title: "Return & Replacement Policy",
    subtitle: "Your satisfaction and product quality matter to us.",
    icon: RefreshCcw,
    intro:
      "Because our products are food items, hygiene and product safety are important. We generally do not accept returns of correctly delivered products received in good condition.",
    sections: [
      {
        title: "When Can You Request a Replacement?",
        content:
          "You may request a replacement if you receive a damaged product, a defective or compromised product, an incorrect item, or packaging that is damaged or tampered with.",
      },
      {
        title: "Report Within 7 Days",
        content:
          "Please report damaged, defective or incorrect products within 7 calendar days of delivery so our team can review your request.",
      },
      {
        title: "What Information Is Required?",
        content:
          "Please share your order ID, registered mobile number, clear photographs or videos of the product and packaging, and a brief explanation of the issue.",
      },
      {
        title: "Replacement Process",
        content:
          "Contact our Customer Care team with the required details. After reviewing and verifying your complaint, we will confirm the appropriate resolution. Approved replacements will be arranged without additional product charges, subject to availability.",
      },
      {
        title: "Non-Returnable Products",
        content:
          "Products delivered correctly and in good condition are generally not eligible for return simply because a customer changes their mind or no longer wants the product. This does not affect rights available under applicable laws.",
      },
      {
        title: "Refunds",
        content:
          "Replacement is our preferred resolution for eligible complaints. If a replacement cannot be arranged, a refund may be considered where appropriate and in accordance with applicable laws. Approved refunds will be processed through the applicable payment method wherever possible.",
      },
    ],
  },

  "/privacy-policy": {
    title: "Privacy Policy",
    subtitle: "Your information deserves care and respect.",
    icon: ShieldCheck,
    intro:
      "Vayurdham respects your privacy. This policy explains what information we may collect when you browse our website, place an order or contact our team, and how we use it.",
    sections: [
      {
        title: "Information We Collect",
        content:
          "Depending on how you use our website, we may collect your name, mobile number, email address, billing and delivery address, order details, payment confirmation information and messages sent to our team.",
      },
      {
        title: "How We Use Your Information",
        content:
          "Your information may be used to process and confirm orders, arrange delivery, communicate order updates, respond to enquiries, handle complaints and improve our website and customer experience.",
      },
      {
        title: "Payments & Orders",
        content:
          "Payment information is handled according to the processes of the applicable payment service provider. We do not intend to store complete debit or credit card details. Necessary order and delivery information may be used to fulfil your purchase.",
      },
      {
        title: "Cookies & Website Information",
        content:
          "Our website may use cookies or similar technologies to support website functionality, remember preferences and understand website usage. You can manage cookies through your browser settings.",
      },
      {
        title: "Sharing of Information",
        content:
          "We do not sell personal information as a business practice. Necessary information may be shared with service providers such as payment processors, delivery partners, hosting providers and customer support services, or where disclosure is required by law.",
      },
      {
        title: "Data Security & Retention",
        content:
          "We take reasonable steps to protect personal information from unauthorised access, misuse or disclosure. Information is retained for as long as reasonably necessary for orders, customer support, business records and legal obligations.",
      },
      {
        title: "Your Choices",
        content:
          "Subject to applicable laws, you may contact us to request access to, correction of or deletion of your personal information, or to opt out of promotional communications.",
      },
      {
        title: "Policy Updates",
        content:
          "We may update this policy when our services, business practices or legal requirements change. The latest version will be published on this page.",
      },
    ],
  },

  "/terms": {
    title: "Terms & Conditions",
    subtitle: "A few things to know before placing your order.",
    icon: FileText,
    intro:
      "By browsing or using the Vayurdham website, you agree to use it responsibly and follow the terms described below.",
    sections: [
      {
        title: "Products & Information",
        content:
          "We make reasonable efforts to display accurate product descriptions, images, pack sizes and prices. Product appearance may vary slightly. Please review the product details before placing an order.",
      },
      {
        title: "Orders & Confirmation",
        content:
          "Submitting an order or enquiry does not necessarily mean that it has been accepted. Orders are subject to confirmation by Vayurdham, product availability and delivery serviceability.",
      },
      {
        title: "Pricing & Payments",
        content:
          "Product prices and applicable charges will be communicated during the ordering process. Available payment methods may include online payment and Cash on Delivery, subject to availability and order confirmation.",
      },
      {
        title: "Delivery",
        content:
          "Delivery is subject to service availability at the provided address. Estimated delivery timelines are not guaranteed and may be affected by logistics or unforeseen circumstances.",
      },
      {
        title: "Cancellations, Returns & Replacements",
        content:
          "Requests concerning cancellations, damaged products, incorrect items or replacements will be reviewed according to our applicable policies. Food products correctly delivered in good condition are generally not eligible for return.",
      },
      {
        title: "Website Use",
        content:
          "You agree not to misuse the website, interfere with its operation, submit false information or attempt unauthorised access to its services.",
      },
      {
        title: "Third-Party Services",
        content:
          "Our website may use or link to third-party payment, delivery or other services. Their own terms and privacy policies may also apply.",
      },
      {
        title: "Changes to These Terms",
        content:
          "Vayurdham may update these terms when necessary. Updated terms will be published on this page and will apply from the date stated.",
      },
    ],
  },
};

function Policies() {
  const location = useLocation();
  const policy = policies[location.pathname];
  const Icon = policy?.icon;

  if (!policy) {
    return (
      <main className="min-h-[60vh] bg-[#fffaf3] px-6 py-20 text-center">
        <h1 className="font-serif text-3xl text-[#422a1c]">
          Policy not found
        </h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 text-sm text-[#60341f]"
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fffaf3] text-[#422a1c]">
      {/* Hero */}
      <section className="bg-[#60341f] px-6 py-16 text-center text-white md:py-20">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-white/10">
          <Icon size={27} />
        </div>

        <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#eac69e]">
          Vayurdham Customer Care
        </p>

        <h1 className="mt-3 font-serif text-4xl md:text-5xl">
          {policy.title}
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/75">
          {policy.subtitle}
        </p>
      </section>

      {/* Policy Content */}
      <section className="mx-auto max-w-4xl px-6 py-14 md:py-20">
        <div className="mb-10 border-b border-[#e6d9ca] pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a16b43]">
            Our Policy
          </p>

          <p className="mt-4 text-sm leading-8 text-[#766453] md:text-base">
            {policy.intro}
          </p>

          <p className="mt-5 text-xs text-[#9a8979]">
            Last Updated: December 24, 2026
          </p>
        </div>

        <div className="space-y-8">
          {policy.sections.map((section, index) => (
            <article key={section.title} className="flex gap-4 sm:gap-6">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eee4d8] text-xs font-semibold text-[#805333]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <h2 className="font-serif text-xl text-[#422a1c] sm:text-2xl">
                  {section.title}
                </h2>

                <p className="mt-3 text-sm leading-8 text-[#766453]">
                  {section.content}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Contact */}
        <div className="mt-14 border border-[#e6d9ca] bg-[#f5eee5] p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-[#422a1c]">
            Need Help?
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#766453]">
            If you have questions about this policy, our team will be happy
            to assist you.
          </p>

          <div className="mt-6 space-y-4 text-sm text-[#603f2b]">
            <a
              href="mailto:Vayurdham@gmail.com"
              className="flex items-center gap-3 hover:text-[#a16b43]"
            >
              <Mail size={17} />
              Vayurdham@gmail.com
            </a>

            <a
              href="tel:+917909373707"
              className="flex items-center gap-3 hover:text-[#a16b43]"
            >
              <Phone size={17} />
              +91 7909373707
            </a>

            <p className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0" />
              Chandkhuri Farm, Raipur, Chhattisgarh - 492101
            </p>
          </div>

          <a
            href="https://wa.me/917909373707"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 bg-[#60341f] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#8b5a39]"
          >
            Contact Customer Care
            <ArrowRight size={15} />
          </a>
        </div>

        <Link
          to="/"
          className="mt-10 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#806044] transition hover:text-[#60341f]"
        >
          <ArrowLeft size={15} />
          Back to Home
        </Link>
      </section>
    </main>
  );
}

export default Policies;
