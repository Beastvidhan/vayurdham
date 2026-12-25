
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import { useCart } from "../CartContext";

function Cart() {
  const {
    cartItems,
    cartCount,
    cartTotal,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN");

  return (
    <main className="min-h-screen bg-[#fffaf3]">
      {/* Page Header */}
      <section className="bg-[#60341f] px-5 py-14 text-center text-white md:py-16">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-[#eac69e]">
          Your Selections
        </p>

        <h1 className="font-serif text-4xl md:text-5xl">
          Shopping Cart
        </h1>

        <p className="mt-4 text-sm text-white/75">
          Review your products before placing your order.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        {cartItems.length === 0 ? (
          /* Empty Cart */
          <div className="py-16 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#eee5d9] text-[#60341f]">
              <ShoppingBag size={34} />
            </div>

            <h2 className="mt-7 font-serif text-3xl text-[#422a1c]">
              Your cart is empty
            </h2>

            <p className="mt-3 text-sm text-[#806b5a]">
              You haven't added any products to your cart yet.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-3 bg-[#60341f] px-7 py-4 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#8b5a39]"
            >
              Explore Products
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_350px]">

            {/* Cart Products */}
            <div>
              <div className="mb-7 flex items-center justify-between border-b border-[#e6d9ca] pb-5">
                <h2 className="font-serif text-2xl text-[#422a1c]">
                  Your Products
                </h2>

                <span className="text-xs text-[#806b5a]">
                  {cartItems.length} product variants
                </span>
              </div>

              <div className="space-y-6">
                {cartItems.map((item) => (
                  <article
                    key={`${item.productId}-${item.weight}`}
                    className="grid grid-cols-[100px_1fr] gap-4 border-b border-[#e6d9ca] pb-6 sm:grid-cols-[130px_1fr] sm:gap-6"
                  >
                    {/* Product Image */}
                    <div className="flex aspect-square items-center justify-center overflow-hidden bg-[#f1e8dd] p-2">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <ShoppingBag
                          size={35}
                          className="text-[#b69b7e]"
                        />
                      )}
                    </div>

                    {/* Product Information */}
                    <div className="flex min-w-0 flex-col justify-between">
                      <div>
                        <h3 className="break-words font-serif text-lg text-[#422a1c] sm:text-xl">
                          {item.name}
                        </h3>

                        <p className="mt-2 text-xs text-[#806b5a]">
                          Pack Size: {item.weight}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-3">
                          <span className="text-base font-bold text-[#60341f]">
                            ₹{formatPrice(item.price)}
                          </span>

                          {item.mrp > item.price && (
                            <span className="text-xs text-[#a18e7b] line-through">
                              ₹{formatPrice(item.mrp)}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Quantity and Remove Controls */}
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                        <div className="inline-flex items-center border border-[#d8c2a9] bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.weight,
                                item.quantity - 1
                              )
                            }
                            disabled={item.quantity <= 1}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="p-2.5 text-[#60341f] transition hover:bg-[#f5eee5] disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Minus size={14} />
                          </button>

                          <span className="min-w-9 text-center text-sm font-semibold text-[#422a1c]">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.weight,
                                item.quantity + 1
                              )
                            }
                            aria-label={`Increase quantity of ${item.name}`}
                            className="p-2.5 text-[#60341f] transition hover:bg-[#f5eee5]"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(item.productId, item.weight)
                          }
                          aria-label={`Remove ${item.name} from cart`}
                          className="flex items-center gap-2 text-xs text-[#9b5947] transition hover:text-red-700"
                        >
                          <Trash2 size={15} />
                          Remove
                        </button>
                      </div>

                      {/* Item Total */}
                      <div className="mt-4 text-right">
                        <p className="text-xs text-[#806b5a]">
                          Item Total
                        </p>

                        <p className="mt-1 font-semibold text-[#60341f]">
                          ₹{formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <Link
                to="/shop"
                className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#806044] transition hover:text-[#60341f]"
              >
                <ArrowLeft size={16} />
                Continue Shopping
              </Link>
            </div>

            {/* Order Summary */}
            <aside className="h-fit border border-[#e6d9ca] bg-white p-6 sm:p-8 lg:sticky lg:top-24">
              <h2 className="font-serif text-2xl text-[#422a1c]">
                Order Summary
              </h2>

              <div className="mt-7 flex justify-between border-b border-[#e6d9ca] pb-5 text-sm">
                <span className="text-[#806b5a]">
                  Total Quantity
                </span>

                <span className="font-semibold text-[#422a1c]">
                  {cartCount}
                </span>
              </div>

              <div className="mt-5 flex justify-between border-b border-[#e6d9ca] pb-5 text-sm">
                <span className="text-[#806b5a]">
                  Product Variants
                </span>

                <span className="font-semibold text-[#422a1c]">
                  {cartItems.length}
                </span>
              </div>

              <div className="mt-5 flex justify-between border-b border-[#e6d9ca] pb-5 text-sm">
                <span className="text-[#806b5a]">
                  Subtotal
                </span>

                <span className="font-semibold text-[#422a1c]">
                  ₹{formatPrice(cartTotal)}
                </span>
              </div>

              <div className="mt-5 flex items-start justify-between gap-3 text-sm">
                <span className="text-[#806b5a]">
                  Delivery Charges
                </span>

                <span className="text-right text-xs text-[#806b5a]">
                  Confirmed by admin
                </span>
              </div>

              <div className="mt-7 border-t border-[#e6d9ca] pt-6">
                <p className="text-xs uppercase tracking-wider text-[#806b5a]">
                  Product Subtotal
                </p>

                <p className="mt-2 font-serif text-3xl font-bold text-[#60341f]">
                  ₹{formatPrice(cartTotal)}
                </p>

                <p className="mt-2 text-xs leading-5 text-[#978777]">
                  Final delivery charges will be confirmed by our team.
                </p>
              </div>

              <Link
                to="/checkout"
                className="mt-7 flex w-full items-center justify-center gap-3 bg-[#60341f] px-5 py-4 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#8b5a39]"
              >
                Proceed to Checkout
                <ArrowRight size={16} />
              </Link>

              <p className="mt-5 text-center text-xs leading-6 text-[#978777]">
                Your order will be sent to Vayurdham through WhatsApp
                after confirmation.
              </p>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}

export default Cart;
