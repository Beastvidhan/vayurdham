
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function Hero() {
  return (
    <section className="relative flex min-h-[600px] items-center overflow-hidden sm:min-h-[650px] lg:min-h-[720px]">

      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=2000&q=90"
        alt="Freshly baked wholegrain bread"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Image Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#28180e]/85 via-[#28180e]/55 to-[#28180e]/10" />

      {/* Content */}
      <div className="relative mx-auto w-full max-w-[1500px] px-6 py-20 sm:px-10 lg:px-16">
        <div className="max-w-3xl text-white">

          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#efd1ad] sm:text-xs sm:tracking-[0.32em]">
            Rooted in Tradition. Made for Today.
          </p>

          <h1 className="font-serif text-[42px] leading-[1.15] sm:text-6xl lg:text-7xl xl:text-[82px]">
            Nature's Goodness,
            <br />
            <span className="italic text-[#eac69e]">
              In Every Grain.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/85 sm:mt-8 sm:text-base sm:leading-8">
            Discover millets, wholesome flours, aromatic spices and everyday
            kitchen essentials from Vayurdham.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 sm:mt-10 sm:gap-5">
            <Link
              to="/shop"
              className="inline-flex items-center gap-3 bg-[#f5e5d1] px-6 py-4 text-[10px] font-bold uppercase tracking-[1.5px] text-[#51301c] transition hover:bg-white sm:px-8 sm:text-xs"
            >
              Shop Collection
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center border border-white/70 px-6 py-4 text-[10px] font-semibold uppercase tracking-[1.5px] text-white transition hover:bg-white hover:text-[#51301c] sm:px-8 sm:text-xs"
            >
              Our Story
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
