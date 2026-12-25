
import { Link } from "react-router-dom";
import { Leaf, Heart, Sprout, ArrowRight } from "lucide-react";

const benefits = [
  {
    icon: Leaf,
    title: "Nature Inspired",
    description: "Thoughtfully selected everyday food essentials.",
  },
  {
    icon: Heart,
    title: "Made with Care",
    description: "A collection chosen with attention to quality.",
  },
  {
    icon: Sprout,
    title: "Rooted in Tradition",
    description: "Bringing traditional ingredients to modern kitchens.",
  },
];

function InfoSections() {
  return (
    <>
      {/* Why Choose Vayurdham */}
      <section className="bg-[#fffaf3] px-5 py-20 sm:px-8 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1200px] text-center">

          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-[#a36c43] sm:text-xs">
            The Vayurdham Difference
          </p>

          <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-tight text-[#422a1c] sm:text-5xl md:text-6xl">
            Goodness That Belongs in Every Kitchen
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#806b5a]">
            Discover a thoughtful collection of millets, grains, spices,
            flours and more for your everyday kitchen.
          </p>

          <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-8">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="flex flex-col items-center"
                >
                  <div className="mb-6 flex h-[76px] w-[76px] items-center justify-center rounded-full border border-[#d8c2a9] text-[#8b5a39] transition duration-300 hover:bg-[#60341f] hover:text-white">
                    <Icon size={29} strokeWidth={1.4} />
                  </div>

                  <h3 className="font-serif text-2xl text-[#422a1c]">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 max-w-xs text-sm leading-7 text-[#806b5a]">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Collection Banner */}
      <section className="relative overflow-hidden bg-[#60341f] px-5 py-24 text-center text-white sm:px-8 md:px-12 md:py-32">

        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" />

        <div className="relative mx-auto max-w-3xl">

          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.3em] text-[#e9c39e] sm:text-xs">
            Bring Home Something Good
          </p>

          <h2 className="font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
            Make Every Meal a Little More Meaningful.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/75">
            Explore the Vayurdham collection and discover ingredients
            for your everyday kitchen.
          </p>

          <Link
            to="/shop"
            className="mt-9 inline-flex items-center gap-3 bg-[#f5e5d1] px-8 py-4 text-[10px] font-bold uppercase tracking-[1.5px] text-[#51301c] transition hover:bg-white sm:text-xs"
          >
            Explore Collection
            <ArrowRight size={17} />
          </Link>

        </div>
      </section>
    </>
  );
}

export default InfoSections;
