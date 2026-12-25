
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    name: "Whole Millets",
    image: "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=700&q=85",
  },
  {
    name: "Millets Flour",
    image: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?w=700&q=85",
  },
  {
    name: "Whole Spices",
    image: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=700&q=85",
  },
  {
    name: "Spice Powders",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=700&q=85",
  },
  {
    name: "Dry Fruits",
    image: "https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=700&q=85",
  },
  {
    name: "Flours & Grains",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=700&q=85",
  },
];

function CategorySection() {
  return (
    <section className="bg-[#fffaf3] px-5 py-20 sm:px-8 md:px-12 md:py-28">
      <div className="mx-auto max-w-[1450px]">

        {/* Section Heading */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5 md:mb-14">
          <div>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-[#a36c43] sm:text-xs">
              Explore Our Collection
            </p>

            <h2 className="font-serif text-4xl text-[#422a1c] sm:text-5xl">
              Shop by Category
            </h2>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 border-b border-[#8b5a39] pb-2 text-[10px] font-bold uppercase tracking-[1.5px] text-[#60341f] transition hover:text-[#a36c43] sm:text-xs"
          >
            View All
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-6 lg:gap-6">
          {categories.map((category) => (
            <Link
              to="/shop"
              key={category.name}
              className="group relative overflow-hidden bg-[#eadfce]"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-[#28180e]/80 via-[#28180e]/10 to-transparent transition duration-500 group-hover:from-[#28180e]/90" />

              <div className="absolute bottom-0 left-0 flex w-full items-end justify-between gap-2 p-3 text-white sm:p-4">
                <h3 className="font-serif text-base leading-tight sm:text-lg lg:text-xl">
                  {category.name}
                </h3>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/60 transition duration-300 group-hover:bg-[#f5e5d1] group-hover:text-[#60341f]">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}

export default CategorySection;
