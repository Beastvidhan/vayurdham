
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  Send,
  MessageCircle,
} from "lucide-react";

const WHATSAPP_NUMBER = "917909373707";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `
Hello Vayurdham! I would like to contact your team.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || "Not provided"}
Subject: ${formData.subject}

Message:
${formData.message}
    `.trim();

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-[#faf8f3] text-[#30291f]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#e9e3d7]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=2000&q=85"
            alt="Fresh natural ingredients"
            className="h-full w-full object-cover opacity-20"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 text-center md:py-32">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#8a6c43]">
            We're Here for You
          </p>

          <h1 className="font-serif text-4xl font-medium md:text-6xl">
            Get in Touch
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#655b4e] md:text-base">
            Have a question about our products, orders, or services?
            We'd love to hear from you. Reach out and our team will
            be happy to assist you.
          </p>
        </div>
      </section>

      {/* Contact Information + Form */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr]">

        {/* Contact Details */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9a774c]">
            Contact Information
          </p>

          <h2 className="mt-4 font-serif text-3xl md:text-4xl">
            Let's Start a Conversation
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#766c60]">
            Whether you need product information, assistance with
            an order, or simply want to know more about Vayurdham,
            we're always happy to help.
          </p>

          <div className="mt-10 space-y-7">

            {/* Phone */}
            <a
              href="tel:+917909373707"
              className="flex gap-4 transition hover:text-[#9a774c]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eee7dc]">
                <Phone size={20} />
              </div>

              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className="mt-1 text-sm text-[#766c60]">
                  +91 7909373707
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:Vayurdham@gmail.com"
              className="flex gap-4 transition hover:text-[#9a774c]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eee7dc]">
                <Mail size={20} />
              </div>

              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="mt-1 text-sm text-[#766c60]">
                  Vayurdham@gmail.com
                </p>
              </div>
            </a>

            {/* Location */}
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eee7dc]">
                <MapPin size={20} />
              </div>

              <div>
                <h3 className="font-semibold">Our Location</h3>
                <p className="mt-1 text-sm text-[#766c60]">
                  Chandkhuri Farm, Raipur, Chhattisgarh - 492101
                </p>
              </div>
            </div>

            {/* Business Hours */}
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eee7dc]">
                <Clock size={20} />
              </div>

              <div>
                <h3 className="font-semibold">Business Hours</h3>
                <p className="mt-1 text-sm text-[#766c60]">
                  Please contact us for assistance.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-sm border border-[#e9e2d7] bg-white p-7 shadow-sm md:p-10">
          <h2 className="font-serif text-3xl">
            Send Us a Message
          </h2>

          <p className="mt-3 text-sm text-[#81776a]">
            Fill in the details below and contact our team directly on WhatsApp.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Your Name *
                </label>

                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full border border-[#e5ded3] bg-[#faf9f6] px-4 py-3 text-sm outline-none transition focus:border-[#92734d]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Email Address *
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full border border-[#e5ded3] bg-[#faf9f6] px-4 py-3 text-sm outline-none transition focus:border-[#92734d]"
                />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="w-full border border-[#e5ded3] bg-[#faf9f6] px-4 py-3 text-sm outline-none transition focus:border-[#92734d]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Subject *
                </label>

                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  className="w-full border border-[#e5ded3] bg-[#faf9f6] px-4 py-3 text-sm outline-none transition focus:border-[#92734d]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Your Message *
              </label>

              <textarea
                name="message"
                required
                rows="5"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full resize-none border border-[#e5ded3] bg-[#faf9f6] px-4 py-3 text-sm outline-none transition focus:border-[#92734d]"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 bg-[#594b36] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#796344]"
            >
              Send via WhatsApp
              <Send size={16} />
            </button>

            <p className="text-xs leading-5 text-[#8b8175]">
              Your message will open in WhatsApp. Please press Send there
              to deliver it to our team.
            </p>
          </form>
        </div>
      </section>

      {/* FAQ CTA */}
      <section className="bg-[#eee9df] px-6 py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">
          <div>
            <div className="flex items-center justify-center gap-2 text-[#92734d] md:justify-start">
              <MessageCircle size={18} />

              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                Need Assistance?
              </span>
            </div>

            <h2 className="mt-3 font-serif text-3xl">
              Looking for something specific?
            </h2>

            <p className="mt-3 text-sm text-[#766c60]">
              Explore our collection of natural and traditional products.
            </p>
          </div>

          <Link
            to="/shop"
            className="flex shrink-0 items-center gap-3 bg-[#594b36] px-7 py-4 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#796344]"
          >
            Explore Products
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Contact;
