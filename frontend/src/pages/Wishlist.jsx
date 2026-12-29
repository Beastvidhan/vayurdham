
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

import products from "../data/products";

function Wishlist() {
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("vayurdham-wishlist") || "[]");
    } catch {
      return [];
    }
  });

  const wishlistProducts = products.filter((product) =>
    wishlist.includes(product.id)
  );

  useEffect(() => {
    localStorage.setItem("vayurdham-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const removeFromWishlist = (productId) => {
    setWishlist((current) =>
      current.filter((id) => id !== productId)
    );
  };

  return (
    <main className="min-h-screen bg-[#fffaf3] px-5 py-14 md:px-10 md:py-20">
      <div className="mx-auto max-w-[1250px]">

        <div className="mb-12 text-center">
          <Heart
            size={30}
            className="mx-auto mb-4 text-[#8b5a39]"
          />

          <h1 className="font-serif text-4xl text-[#60341f] md:text-5xl">
            My Wishlist
          </h1>

          <p className="mt-3 text-sm text-[#806b5a]">
            Your favourite Vayurdham products, all in one place.
          </p>

          <p className="mt-3 text-xs text-[#a36c43]">
            {wishlistProducts.length} saved products
          </p>
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="py-16 text-center">
            <Heart
              size={55}
              strokeWidth={1}
              className="mx-auto text-[#cbb7a5]"
            />

            <h2 className="mt-6 font-serif text-2xl text-[#60341f]">
              Your wishlist is empty
            </h2>

            <p className="mt-3 text-sm text-[#806b5a]">
              Save products you love and find them here anytime.
            </p>

            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 bg-[#60341f] px-7 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#8b5a39]"
            >
              <ShoppingBag size={16} />
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {wishlistProducts.map((product) => (
              <article
                key={product.id}
                className="group bg-white"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#f5eee5]">
                  <Link to={`/product/${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#a13d35] shadow-md transition hover:bg-[#fbe8df]"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#a36c43]">
                    {product.category}
                  </p>

                  <Link
                    to={`/product/${product.id}`}
                    className="mt-2 block font-serif text-lg text-[#422a1c] hover:text-[#a36c43]"
                  >
                    {product.name}
                  </Link>

                  {product.variants?.[0] && (
                    <p className="mt-3 text-lg font-bold text-[#60341f]">
                      ₹{product.variants[0].price}
                    </p>
                  )}

                  <Link
                    to={`/product/${product.id}`}
                    className="mt-4 flex h-11 items-center justify-center bg-[#60341f] text-[10px] font-bold uppercase tracking-wider text-white transition hover:bg-[#8b5a39]"
                  >
                    View Product
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default Wishlist;
