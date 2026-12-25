
import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag } from "lucide-react";

const products = [
  {
    name: "Premium Red Chilli",
    category: "Whole Spices",
    price: "Price coming soon",
    image:
      "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=700&q=85",
  },
  {
    name: "Green Cardamom",
    category: "Whole Spices",
    price: "Price coming soon",
    image:
      "https://images.unsplash.com/photo-1755598603882-0ae60e41cf6e?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Premium Pistachios",
    category: "Dry Fruits",
    price: "Price coming soon",
    image:
      "https://images.unsplash.com/photo-1723110568223-f83071ddd4e5?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Natural Millet Flour",
    category: "Millets Flour",
    price: "Price coming soon",
    image:
      "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?w=700&q=85",
  },
];

function FeaturedSection() {
  return (
    <section className="bg-[#f3eadf] px-5 py-20 sm:px-8 md:px-12 md:py-28">
      <div className="mx-auto max-w-[1450px]">
        {/* Section Heading */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5 md:mb-14">
          <div>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-[#a36c43] sm:text-xs">
              Handpicked for Your Kitchen
            </p>

            <h2 className="font-serif text-4xl text-[#422a1c] sm:text-5xl">
              Featured Products
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-[#806b5a]">
              Explore everyday essentials selected from our collection.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 border-b border-[#8b5a39] pb-2 text-[10px] font-bold uppercase tracking-[1.5px] text-[#60341f] transition hover:text-[#a36c43] sm:text-xs"
          >
            Explore All Products
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-4 md:gap-7">
          {products.map((product) => (
            <div key={product.name} className="group min-w-0">
              <Link
                to="/shop"
                className="relative block overflow-hidden bg-white"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
                  />
                </div>

                <span className="absolute left-3 top-3 bg-[#fffaf3] px-3 py-2 text-[8px] font-bold uppercase tracking-[1.5px] text-[#60341f] sm:text-[9px]">
                  Featured
                </span>
              </Link>

              <div className="pt-4">
                <p className="text-[9px] font-semibold uppercase tracking-[1.5px] text-[#a36c43] sm:text-[10px]">
                  {product.category}
                </p>

                <h3 className="mt-2 font-serif text-base text-[#422a1c] sm:text-lg md:text-xl">
                  {product.name}
                </h3>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-[10px] text-[#806b5a] sm:text-xs">
                    {product.price}
                  </span>

                  <Link
                    to="/shop"
                    aria-label={`Explore ${product.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#60341f] text-white transition hover:bg-[#8b5a39]"
                  >
                    <ShoppingBag size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedSection;
