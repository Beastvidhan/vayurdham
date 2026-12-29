
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  ArrowLeft,
  Check,
} from "lucide-react";

import products from "../data/products";
import { useCart } from "../CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find(
    (item) => String(item.id) === id
  );

  const [selectedVariant, setSelectedVariant] = useState(
    product?.variants?.[0] || null
  );

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("vayurdham-wishlist") || "[]"
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants?.[0] || null);
      setQuantity(1);
    }
  }, [id]);

  useEffect(() => {
    localStorage.setItem(
      "vayurdham-wishlist",
      JSON.stringify(wishlist)
    );
  }, [wishlist]);

  if (!product) {
    return (
      <main className="flex min-h-[65vh] flex-col items-center justify-center bg-[#fffaf3] px-5 text-center">
        <h1 className="font-serif text-3xl text-[#422a1c]">
          Product Not Found
        </h1>

        <p className="mt-3 text-sm text-[#806b5a]">
          Sorry, this product is currently unavailable.
        </p>

        <Link
          to="/shop"
          className="mt-7 bg-[#60341f] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white"
        >
          Back to Shop
        </Link>
      </main>
    );
  }

  const isWishlisted = wishlist.includes(product.id);

  const toggleWishlist = () => {
    setWishlist((current) =>
      current.includes(product.id)
        ? current.filter((item) => item !== product.id)
        : [...current, product.id]
    );
  };

  const handleAddToCart = () => {
    if (!selectedVariant) return;

    addToCart(product, selectedVariant, quantity);
    setAdded(true);

    setTimeout(() => setAdded(false), 1800);
  };

  const discount =
    selectedVariant?.mrp > selectedVariant?.price
      ? Math.round(
          ((selectedVariant.mrp - selectedVariant.price) /
            selectedVariant.mrp) *
            100
        )
      : 0;

  return (
    <main className="min-h-screen bg-[#fffaf3] px-5 py-10 md:px-10 md:py-14">
      <div className="mx-auto max-w-[1350px]">
        {/* Breadcrumb */}
        <Link
          to="/shop"
          className="mb-9 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#806b5a] transition hover:text-[#60341f]"
        >
          <ArrowLeft size={16} />
          Back to Collection
        </Link>

        {/* Product Layout */}
        <section className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
          {/* Product Image */}
          <div className="relative flex min-h-[420px] items-center justify-center bg-[#f3e9dc] p-8 md:min-h-[650px] md:p-14">
            <img
              src={product.image}
              alt={product.name}
              className="max-h-[520px] w-full object-contain"
            />

            <button
              type="button"
              onClick={toggleWishlist}
              aria-label={
                isWishlisted
                  ? "Remove from wishlist"
                  : "Add to wishlist"
              }
              aria-pressed={isWishlisted}
              className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110"
            >
              <Heart
                size={22}
                className={
                  isWishlisted
                    ? "fill-[#a13d35] text-[#a13d35]"
                    : "text-[#60341f]"
                }
              />
            </button>
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#a36c43]">
              {product.category}
            </p>

            <h1 className="mt-4 font-serif text-3xl leading-tight text-[#422a1c] sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            <div className="my-7 h-px w-full bg-[#e6d9ca]" />

            <p className="text-sm leading-8 text-[#806b5a] md:text-base">
              {product.description}
            </p>

            {/* Pack Size */}
            {product.variants?.length > 0 && (
              <div className="mt-9">
                <p className="mb-4 text-[11px] font-bold uppercase tracking-[2px] text-[#60341f]">
                  Select Pack Size
                </p>

                <div className="flex flex-wrap gap-3">
                  {product.variants.map((variant) => {
                    const active =
                      selectedVariant?.weight === variant.weight;

                    return (
                      <button
                        key={variant.weight}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`min-w-[110px] border px-5 py-4 text-sm font-semibold transition ${
                          active
                            ? "border-[#60341f] bg-[#60341f] text-white"
                            : "border-[#d8c2a9] bg-white text-[#60341f] hover:border-[#60341f]"
                        }`}
                      >
                        {variant.weight}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Price */}
            {selectedVariant && (
              <div className="mt-9 border-t border-[#e6d9ca] pt-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-3xl font-bold text-[#60341f]">
                    ₹{selectedVariant.price}
                  </span>

                  {selectedVariant.mrp > selectedVariant.price && (
                    <>
                      <span className="text-base text-[#978777] line-through">
                        ₹{selectedVariant.mrp}
                      </span>

                      <span className="bg-[#e9f1df] px-3 py-2 text-xs font-semibold text-[#4d7138]">
                        Save {discount}%
                      </span>
                    </>
                  )}
                </div>

                <p className="mt-2 text-xs text-[#978777]">
                  Inclusive of applicable taxes
                </p>
              </div>
            )}

            {/* Quantity */}
            <div className="mt-8">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[2px] text-[#60341f]">
                Quantity
              </p>

              <div className="flex h-12 w-fit items-center border border-[#d8c2a9] bg-white">
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => Math.max(1, current - 1))
                  }
                  aria-label="Decrease quantity"
                  className="px-4 text-[#60341f]"
                >
                  <Minus size={16} />
                </button>

                <span className="min-w-10 text-center text-sm font-semibold text-[#422a1c]">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => current + 1)
                  }
                  aria-label="Increase quantity"
                  className="px-4 text-[#60341f]"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              type="button"
              disabled={!selectedVariant}
              onClick={handleAddToCart}
              className={`mt-8 flex h-14 w-full items-center justify-center gap-3 text-xs font-bold uppercase tracking-[2px] text-white transition ${
                added
                  ? "bg-[#52733b]"
                  : "bg-[#60341f] hover:bg-[#8b5a39]"
              }`}
            >
              {added ? (
                <>
                  <Check size={18} />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag size={18} />
                  Add to Cart
                </>
              )}
            </button>

            <Link
              to="/cart"
              className="mt-4 flex h-14 w-full items-center justify-center border border-[#60341f] text-xs font-bold uppercase tracking-[2px] text-[#60341f] transition hover:bg-[#60341f] hover:text-white"
            >
              View Cart
            </Link>

            <p className="mt-6 text-center text-xs leading-6 text-[#978777]">
              Bringing nature's goodness to your everyday life.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default ProductDetails;
