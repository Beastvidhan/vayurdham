
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

function Footer() {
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
            <Link to="/shipping-policy" className="transition hover:text-[#eac69e]">Shipping Policy</Link>
            <Link to="/return-policy" className="transition hover:text-[#eac69e]">Return Policy</Link>
            <Link to="/privacy-policy" className="transition hover:text-[#eac69e]">Privacy Policy</Link>
            <Link to="/terms" className="transition hover:text-[#eac69e]">Terms & Conditions</Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-6 text-[11px] font-bold uppercase tracking-[2px]">
            Get in Touch
          </h3>

          <div className="flex flex-col gap-5 text-sm leading-7 text-white/65">
            <a
              href="tel:+917909373707"
              className="flex items-center gap-3 transition hover:text-[#eac69e]"
            >
              <Phone size={16} />
              +91 7909373707
            </a>

            <a
              href="mailto:Vayurdham@gmail.com"
              className="flex items-center gap-3 transition hover:text-[#eac69e]"
            >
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
