
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

function Footer() {
  const socialLinks = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/vayurdham_com?utm_source=qr&cnvx=eWN1eWx2bDc4cm9v",
      type: "instagram",
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/share/19ktsaaPdt/",
      type: "facebook",
    },
    {
      name: "YouTube",
      url: "https://youtube.com/@vayurdham856?si=Q10ns1VlBJ9HAlDn",
      type: "youtube",
    },
  ];

  const SocialIcon = ({ type }) => {
    if (type === "instagram") {
      return (
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    }

    if (type === "facebook") {
      return (
        <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor">
          <path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.2v3.2H10V21h3.4z" />
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor">
        <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15.4V8.6l6 3.4-6 3.4Z" />
      </svg>
    );
  };

  return (
    <footer className="bg-[#352015] px-5 pb-8 pt-16 text-[#f8eadb] sm:px-8 md:px-12 md:pt-20">
      <div className="mx-auto grid max-w-[1450px] gap-12 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div>
          <Link to="/" className="inline-block">
            <h2 className="font-serif text-3xl font-bold tracking-[3px]">
              VAYURDHAM
            </h2>
            <p className="mt-1 text-[9px] tracking-[4px] text-[#d9b997]">
              NATURE'S FINEST
            </p>
          </Link>

          <p className="mt-6 max-w-xs text-sm leading-8 text-white/65">
            Bringing nature's goodness to your everyday kitchen through
            millets, grains, spices and wholesome essentials.
          </p>

          {/* Social Media */}
          <div className="mt-7">
            <h3 className="mb-4 text-[10px] font-bold uppercase tracking-[2px] text-[#d9b997]">
              Follow Us
            </h3>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Vayurdham on ${social.name}`}
                  title={social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-md bg-[#f8eadb] text-[#352015] transition hover:-translate-y-1 hover:bg-[#eac69e]"
                >
                  <SocialIcon type={social.type} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-6 text-[11px] font-bold uppercase tracking-[2px]">
            Quick Links
          </h3>
          <div className="flex flex-col gap-4 text-sm text-white/65">
            <Link to="/" className="transition hover:text-[#eac69e]">Home</Link>
            <Link to="/shop" className="transition hover:text-[#eac69e]">Shop</Link>
            <Link to="/about" className="transition hover:text-[#eac69e]">About Us</Link>
            <Link to="/contact" className="transition hover:text-[#eac69e]">Contact Us</Link>
          </div>
        </div>

        {/* Customer Care */}
        <div>
          <h3 className="mb-6 text-[11px] font-bold uppercase tracking-[2px]">
            Customer Care
          </h3>
          <div className="flex flex-col gap-4 text-sm text-white/65">
            <Link to="/shipping-policy" className="hover:text-[#eac69e]">Shipping Policy</Link>
            <Link to="/return-policy" className="hover:text-[#eac69e]">Return Policy</Link>
            <Link to="/privacy-policy" className="hover:text-[#eac69e]">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#eac69e]">Terms & Conditions</Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-6 text-[11px] font-bold uppercase tracking-[2px]">
            Get in Touch
          </h3>

          <div className="flex flex-col gap-5 text-sm leading-7 text-white/65">
            <a href="tel:+917909373707" className="flex items-center gap-3 hover:text-[#eac69e]">
              <Phone size={16} />
              +91 7909373707
            </a>

            <a href="mailto:Vayurdham@gmail.com" className="flex items-center gap-3 hover:text-[#eac69e]">
              <Mail size={16} />
              Vayurdham@gmail.com
            </a>

            <p className="flex items-center gap-3">
              <MapPin size={16} />
              Chandkhuri Farm, Raipur, Chhattisgarh - 492101
            </p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto flex max-w-[1450px] flex-col justify-between gap-3 pt-7 text-xs text-white/50 sm:flex-row">
        <p>© {new Date().getFullYear()} Vayurdham. All rights reserved.</p>
        <p>Rooted in Nature. Made with Care.</p>
      </div>
    </footer>
  );
}

export default Footer;
