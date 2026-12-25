
import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import {
  Search,
  SlidersHorizontal,
  ShoppingBag,
  X,
  Minus,
  Plus,
} from "lucide-react";

import products from "../data/products";
import { useCart } from "../CartContext";

const categories = [
  "All Products",
  "Whole Millets",
  "Millets Flour",
  "Whole Spices",
  "Whole Spices Powder",
  "Blend Spices",
  "Flour",
  "Dry Fruits & Immunity Booster",
  "Rice",
  "Grains & Pulses",
  "Sugar",
  "Salt & Jaggery",
];

function Shop() {
  const { addToCart } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();

  const [activeCategory, setActiveCategory] = useState("All Products");
  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState("");

  // Keep search input synchronized with Navbar URL search.
  useEffect(() => {
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  const handleSearchChange = (value) => {
    setSearch(value);

    if (value.trim()) {
      setSearchParams({ search: value }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All Products" ||
        product.category === activeCategory;

      const matchesSearch =
        !query ||
        `${product.name} ${product.category || ""}`
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const openProduct = (product) => {
    setSelectedProduct(product);
    setSelectedVariant(product.variants?.[0] || null);
    setQuantity(1);
    setAddedMessage("");
  };

  const closeProduct = () => {
    setSelectedProduct(null);
    setSelectedVariant(null);
    setQuantity(1);
    setAddedMessage("");
  };

  const handleAddToCart = () => {
    if (!selectedProduct || !selectedVariant) return;

    addToCart(selectedProduct, selectedVariant, quantity);

    setAddedMessage("Product successfully added to your cart!");

    setTimeout(() => {
      closeProduct();
    }, 700);
  };

  return (
    <main className="min-h-screen bg-[#fffaf3]">
      {/* Shop Header */}
      <section className="bg-[#60341f] px-5 py-16 text-center text-white md:py-20">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#eac69e]">
          Discover Vayurdham
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl">
          Our Collection
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75">
          Explore our collection of millets, grains, spices and everyday
          kitchen essentials.
        </p>
      </section>

      {/* Shop Content */}
      <section className="mx-auto max-w-[1450px] px-5 py-14 md:px-10 md:py-20">
        {/* Search */}
        <div className="mx-auto mb-12 max-w-2xl">
          <div className="flex items-center gap-3 border border-[#d8c2a9] bg-white px-5 py-4">
            <Search size={19} className="shrink-0 text-[#8b5a39]" />

            <input
              type="text"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search for products..."
              className="w-full bg-transparent text-sm text-[#422a1c] outline-none placeholder:text-[#a8998a]"
            />

            {search && (
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                aria-label="Clear search"
                className="text-[#8b5a39] hover:text-[#60341f]"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-12">
          <div className="mb-6 flex items-center gap-2 text-[#60341f]">
            <SlidersHorizontal size={18} />

            <h2 className="text-xs font-bold uppercase tracking-[2px]">
              Shop by Category
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`border px-5 py-3 text-xs font-semibold transition ${
                  activeCategory === category
                    ? "border-[#60341f] bg-[#60341f] text-white"
                    : "border-[#d8c2a9] bg-white text-[#60341f] hover:border-[#60341f]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Listing */}
        <div className="border-t border-[#e6d9ca] pt-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-2xl text-[#422a1c] md:text-3xl">
              {activeCategory}
            </h2>

            <p className="text-xs text-[#806b5a]">
              {filteredProducts.length} products
            </p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 md:gap-7 lg:grid-cols-4">
              {filteredProducts.map((product, index) => {
                const startingVariant = product.variants?.[0];

                const displayPrice =
                  startingVariant?.price ?? product.price;

                return (
                  <article
                    key={product.id ?? `${product.name}-${index}`}
                    className="group min-w-0"
                  >
                    <button
                      type="button"
                      onClick={() => openProduct(product)}
                      className="block w-full text-left"
                    >
                      <div className="relative aspect-[4/5] overflow-hidden bg-[#f5eee5]">
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className="h-full w-full object-contain p-3 transition duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="pt-4">
                        <p className="text-[9px] font-semibold uppercase tracking-[1.5px] text-[#a36c43] sm:text-[10px]">
                          {product.category}
                        </p>

                        <h3 className="mt-2 font-serif text-base text-[#422a1c] sm:text-lg">
                          {product.name}
                        </h3>

                        <p className="mt-3 border-t border-[#e6d9ca] pt-3 text-sm font-semibold text-[#60341f]">
                          {displayPrice != null
                            ? `From ₹${displayPrice}`
                            : "View product details"}
                        </p>

                        <p className="mt-2 text-[10px] uppercase tracking-wider text-[#a36c43]">
                          View product details
                        </p>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="py-20 text-center">
              <h3 className="font-serif text-2xl text-[#422a1c]">
                No products found
              </h3>

              <p className="mt-3 text-sm text-[#806b5a]">
                Try another product name or select a different category.
              </p>

              <button
                onClick={() => {
                  handleSearchChange("");
                  setActiveCategory("All Products");
                }}
                className="mt-6 bg-[#60341f] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#8b5a39]"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Product Details Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4"
          onClick={closeProduct}
        >
          <div
            className="relative my-auto w-full max-w-4xl bg-[#fffaf3] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeProduct}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#60341f] shadow-md transition hover:bg-[#f0e4d7]"
              aria-label="Close product details"
            >
              <X size={20} />
            </button>

            <div className="grid md:grid-cols-2">
              {/* Product Image */}
              <div className="flex min-h-[320px] items-center justify-center bg-[#f1e8dd] p-8 md:min-h-[550px]">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="max-h-[480px] w-full object-contain"
                />
              </div>

              {/* Product Information */}
              <div className="flex flex-col justify-center p-7 md:p-10">
                <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#a36c43]">
                  {selectedProduct.category}
                </p>

                <h2 className="mt-4 font-serif text-3xl leading-tight text-[#422a1c] md:text-4xl">
                  {selectedProduct.name}
                </h2>

                <p className="mt-5 text-sm leading-7 text-[#806b5a]">
                  {selectedProduct.description ||
                    "Explore this Vayurdham product."}
                </p>

                {selectedProduct.variants?.length > 0 && (
                  <>
                    <div className="mt-8">
                      <p className="mb-4 text-xs font-bold uppercase tracking-[1.5px] text-[#60341f]">
                        Select Pack Size
                      </p>

                      <div className="flex flex-wrap gap-3">
                        {selectedProduct.variants.map((variant) => (
                          <button
                            key={variant.weight}
                            onClick={() => {
                              setSelectedVariant(variant);
                              setQuantity(1);
                            }}
                            className={`border px-5 py-3 text-sm font-semibold transition ${
                              selectedVariant?.weight === variant.weight
                                ? "border-[#60341f] bg-[#60341f] text-white"
                                : "border-[#d8c2a9] bg-white text-[#60341f] hover:border-[#60341f]"
                            }`}
                          >
                            {variant.weight}
                          </button>
                        ))}
                      </div>
                    </div>

                    {selectedVariant && (
                      <div className="mt-7 border-t border-[#e6d9ca] pt-6">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-2xl font-bold text-[#60341f]">
                            ₹{selectedVariant.price}
                          </span>

                          <span className="text-sm text-[#978777] line-through">
                            ₹{selectedVariant.mrp}
                          </span>

                          <span className="bg-[#e9f1df] px-3 py-1 text-xs font-semibold text-[#4d7138]">
                            Save ₹
                            {selectedVariant.mrp -
                              selectedVariant.price}
                          </span>
                        </div>

                        <p className="mt-2 text-xs text-[#806b5a]">
                          Inclusive of applicable taxes
                        </p>
                      </div>
                    )}

                    {/* Quantity */}
                    <div className="mt-7">
                      <p className="mb-3 text-xs font-bold uppercase tracking-[1.5px] text-[#60341f]">
                        Quantity
                      </p>

                      <div className="inline-flex items-center border border-[#d8c2a9] bg-white">
                        <button
                          onClick={() =>
                            setQuantity((current) =>
                              Math.max(1, current - 1)
                            )
                          }
                          className="p-3 text-[#60341f] hover:bg-[#f5eee5]"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={15} />
                        </button>

                        <span className="min-w-10 text-center text-sm font-semibold text-[#422a1c]">
                          {quantity}
                        </span>

                        <button
                          onClick={() =>
                            setQuantity((current) => current + 1)
                          }
                          className="p-3 text-[#60341f] hover:bg-[#f5eee5]"
                          aria-label="Increase quantity"
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="mt-8 border-t border-[#e6d9ca] pt-5">
                      <p className="text-xs text-[#806b5a]">
                        Total for {quantity} × {selectedVariant?.weight}
                      </p>

                      <p className="mt-1 font-serif text-2xl font-bold text-[#60341f]">
                        ₹
                        {selectedVariant
                          ? selectedVariant.price * quantity
                          : 0}
                      </p>
                    </div>

                    {/* Add to Cart */}
                    <button
                      disabled={!selectedVariant}
                      onClick={handleAddToCart}
                      className="mt-7 flex w-full items-center justify-center gap-3 bg-[#60341f] px-6 py-4 text-xs font-bold uppercase tracking-[2px] text-white transition hover:bg-[#8b5a39] disabled:opacity-50"
                    >
                      <ShoppingBag size={17} />
                      Add to Cart
                    </button>

                    {addedMessage && (
                      <p className="mt-3 text-center text-sm font-medium text-[#52733b]">
                        {addedMessage}
                      </p>
                    )}
                  </>
                )}

                {!selectedProduct.variants?.length && (
                  <p className="mt-6 text-sm text-[#9b5947]">
                    Product pack information is currently unavailable.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Shop;
