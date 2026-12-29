
import { useMemo, useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  ShoppingBag,
  Heart,
  X,
  Minus,
  Plus,
  Check,
} from "lucide-react";

import products, { categories } from "../data/products";
import { useCart } from "../CartContext";

const shopCategories = ["All Products", ...categories];

function Shop() {
  const { addToCart } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();

  const [activeCategory, setActiveCategory] = useState("All Products");
  const [search, setSearch] = useState(searchParams.get("search") || "");

  const [selectedVariants, setSelectedVariants] = useState({});
  const [quantities, setQuantities] = useState({});
  const [addedProduct, setAddedProduct] = useState(null);

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem("vayurdham-wishlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  useEffect(() => {
    localStorage.setItem("vayurdham-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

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

  const getSelectedVariant = (product) => {
    return (
      product.variants?.find(
        (variant) => variant.weight === selectedVariants[product.id]
      ) || product.variants?.[0]
    );
  };

  const getQuantity = (product) => quantities[product.id] || 1;

  const toggleWishlist = (productId) => {
    setWishlist((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    );
  };

  const handleVariantChange = (productId, weight) => {
    setSelectedVariants((current) => ({
      ...current,
      [productId]: weight,
    }));
  };

  const handleQuantityChange = (productId, change) => {
    setQuantities((current) => ({
      ...current,
      [productId]: Math.max(1, (current[productId] || 1) + change),
    }));
  };

  const handleAddToCart = (product) => {
    const variant = getSelectedVariant(product);
    if (!variant) return;

    addToCart(product, variant, getQuantity(product));
    setAddedProduct(product.id);

    setTimeout(() => {
      setAddedProduct((current) =>
        current === product.id ? null : current
      );
    }, 1800);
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
      <section className="mx-auto max-w-[1450px] px-5 py-12 md:px-10 md:py-16">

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
            {shopCategories.map((category) => (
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
            <div className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

              {filteredProducts.map((product, index) => {
                const variant = getSelectedVariant(product);
                const quantity = getQuantity(product);
                const isWishlisted = wishlist.includes(product.id);
                const isAdded = addedProduct === product.id;

                return (
                  <article
                    key={product.id ?? `${product.name}-${index}`}
                    className="group min-w-0"
                  >

                    {/* Product Image */}
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#f5eee5]">

                      <Link
                        to={`/product/${product.id}`}
                        aria-label={`View ${product.name}`}
                        className="block h-full w-full"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105"
                        />
                      </Link>

                      {/* Wishlist */}
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={
                          isWishlisted
                            ? "Remove from wishlist"
                            : "Add to wishlist"
                        }
                        aria-pressed={isWishlisted}
                        className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110"
                      >
                        <Heart
                          size={20}
                          className={
                            isWishlisted
                              ? "fill-[#a13d35] text-[#a13d35]"
                              : "text-[#60341f]"
                          }
                        />
                      </button>
                    </div>

                    {/* Product Information */}
                    <div className="pt-4">

                      <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#a36c43]">
                        {product.category}
                      </p>

                      <Link
                        to={`/product/${product.id}`}
                        className="mt-2 block min-h-[48px] font-serif text-lg leading-snug text-[#422a1c] transition hover:text-[#a36c43]"
                      >
                        {product.name}
                      </Link>

                      {product.description && (
                        <p className="mt-2 line-clamp-2 text-xs leading-6 text-[#806b5a]">
                          {product.description}
                        </p>
                      )}

                      {/* Pack Size Selection */}
                      {product.variants?.length > 0 ? (
                        <>
                          <div className="mt-5">
                            <p className="mb-3 text-[10px] font-bold uppercase tracking-[1.5px] text-[#60341f]">
                              Select Pack Size
                            </p>

                            <div className="flex flex-wrap gap-2">
                              {product.variants.map((item) => {
                                const isSelected =
                                  variant?.weight === item.weight;

                                return (
                                  <button
                                    key={item.weight}
                                    type="button"
                                    onClick={() =>
                                      handleVariantChange(
                                        product.id,
                                        item.weight
                                      )
                                    }
                                    className={`rounded-full border px-3 py-2 text-xs transition ${
                                      isSelected
                                        ? "border-[#60341f] bg-[#60341f] font-semibold text-white"
                                        : "border-[#cdb39d] text-[#805337] hover:border-[#60341f]"
                                    }`}
                                  >
                                    {item.weight}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Dynamic Price */}
                          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#e6d9ca] pt-4">
                            <span className="text-xl font-bold text-[#60341f]">
                              ₹{variant.price}
                            </span>

                            {variant.mrp > variant.price && (
                              <>
                                <span className="text-sm text-[#978777] line-through">
                                  ₹{variant.mrp}
                                </span>

                                <span className="bg-[#e9f1df] px-2 py-1 text-[10px] font-semibold text-[#4d7138]">
                                  Save ₹{variant.mrp - variant.price}
                                </span>
                              </>
                            )}
                          </div>

                          {/* Quantity and Add to Cart */}
                          <div className="mt-4 flex items-center gap-3">

                            <div className="flex h-11 shrink-0 items-center border border-[#d8c2a9] bg-white">
                              <button
                                type="button"
                                onClick={() =>
                                  handleQuantityChange(product.id, -1)
                                }
                                aria-label="Decrease quantity"
                                className="px-2 text-[#60341f]"
                              >
                                <Minus size={14} />
                              </button>

                              <span className="min-w-6 text-center text-sm font-semibold text-[#422a1c]">
                                {quantity}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  handleQuantityChange(product.id, 1)
                                }
                                aria-label="Increase quantity"
                                className="px-2 text-[#60341f]"
                              >
                                <Plus size={14} />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleAddToCart(product)}
                              className={`flex h-11 flex-1 items-center justify-center gap-2 px-3 text-[10px] font-bold uppercase tracking-wider text-white transition ${
                                isAdded
                                  ? "bg-[#52733b]"
                                  : "bg-[#60341f] hover:bg-[#8b5a39]"
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check size={16} />
                                  Added
                                </>
                              ) : (
                                <>
                                  <ShoppingBag size={16} />
                                  Add to Cart
                                </>
                              )}
                            </button>

                          </div>

                          {/* Individual Product Page */}
                          <Link
                            to={`/product/${product.id}`}
                            className="mt-3 flex h-11 w-full items-center justify-center border border-[#60341f] bg-transparent px-4 text-[10px] font-bold uppercase tracking-wider text-[#60341f] transition hover:bg-[#60341f] hover:text-white"
                          >
                            View Product
                          </Link>
                        </>
                      ) : (
                        <p className="mt-5 text-sm text-[#9b5947]">
                          Pack information currently unavailable.
                        </p>
                      )}

                    </div>
                  </article>
                );
              })}

            </div>
          ) : (
            <div className="py-20 text-center">
              <h3 className="font-serif text-2xl text-[#422a1c]">
                {categories.includes(activeCategory) && !search.trim()
                  ? "Coming Soon"
                  : "No products found"}
              </h3>

              <p className="mt-3 text-sm text-[#806b5a]">
                {categories.includes(activeCategory) && !search.trim()
                  ? `We're preparing products for ${activeCategory}. Please check back soon.`
                  : "Try another product name or select a different category."}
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
    </main>
  );
}

export default Shop;
