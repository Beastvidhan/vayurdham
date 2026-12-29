
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Search,
  ShoppingBag,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Heart,
} from "lucide-react";

import { useCart } from "../CartContext";
import products from "../data/products";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const { cartCount } = useCart();
  const navigate = useNavigate();

  const categories = useMemo(
    () => [
      ...new Set(
        products.map((product) => product.category).filter(Boolean)
      ),
    ],
    []
  );

  const links = [
    { name: "Home", path: "/" },
    { name: "Recipes", path: "/recipes" },
    { name: "Nutritionist & Wellness Coach", path: "/wellness" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  const matchingProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return [];

    return products
      .filter((product) =>
        `${product.name} ${product.category || ""}`
          .toLowerCase()
          .includes(query)
      )
      .slice(0, 6);
  }, [searchTerm]);

  const closeMenus = () => {
    setMenuOpen(false);
    setSearchOpen(false);
    setSearchTerm("");
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (!searchTerm.trim()) return;

    navigate(`/shop?search=${encodeURIComponent(searchTerm.trim())}`);
    closeMenus();
  };

  const openProductSearch = (product) => {
    navigate(`/shop?search=${encodeURIComponent(product.name)}`);
    closeMenus();
  };

  const openCategory = (category) => {
    navigate(`/shop?search=${encodeURIComponent(category)}`);
    closeMenus();
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="w-full overflow-hidden bg-[#352015] px-3 py-2 text-center text-[9px] tracking-[2px] text-[#f8e9d7] sm:text-[10px] sm:tracking-[2.5px]">
        BRINGING NATURE'S GOODNESS TO YOUR EVERYDAY LIFE
      </div>

      <header className="sticky top-0 z-50 w-full bg-[#60341f] text-white shadow-md">

        {/* Main Navbar */}
        <div className="mx-auto grid h-[76px] max-w-[1500px] grid-cols-3 items-center px-5 md:h-[90px] md:px-10">

          {/* Mobile Menu */}
          <div className="flex items-center justify-start">
            <button
              onClick={() => {
                setMenuOpen(!menuOpen);
                setSearchOpen(false);
              }}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="transition hover:text-[#eac69e] lg:hidden"
            >
              {menuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex items-center justify-center">
            <Link to="/" onClick={closeMenus} className="text-center">
              <h1 className="whitespace-nowrap font-serif text-xl font-bold tracking-[2px] sm:text-2xl sm:tracking-[3px]">
                VAYURDHAM
              </h1>

              <p className="mt-1 text-[7px] tracking-[3px] text-[#e5c7a8] sm:text-[8px] sm:tracking-[4px]">
                NATURE'S FINEST
              </p>
            </Link>
          </div>

          {/* Search, Wishlist and Cart */}
          <div className="flex items-center justify-end gap-4 sm:gap-6">

            {/* Search */}
            <button
              onClick={() => {
                setSearchOpen(!searchOpen);
                setMenuOpen(false);
                setSearchTerm("");
              }}
              aria-label="Toggle search"
              aria-expanded={searchOpen}
              className="transition hover:text-[#eac69e]"
            >
              {searchOpen ? <X size={21} /> : <Search size={21} />}
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              onClick={closeMenus}
              aria-label="My Wishlist"
              className="relative transition hover:text-[#eac69e]"
            >
              <Heart size={22} />
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              onClick={closeMenus}
              aria-label={`Shopping cart, ${cartCount} items`}
              className="relative transition hover:text-[#eac69e]"
            >
              <ShoppingBag size={22} />

              {cartCount > 0 && (
                <span className="absolute -right-2.5 -top-2.5 flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-[#eac69e] px-1 text-[10px] font-bold text-[#352015]">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Search Dropdown */}
        {searchOpen && (
          <div className="absolute left-0 top-full w-full border-t border-white/15 bg-[#60341f] px-5 py-5 shadow-xl">
            <form
              onSubmit={handleSearch}
              className="mx-auto flex w-full max-w-2xl items-center gap-3 rounded-sm bg-[#fffaf3] px-4"
            >
              <Search size={19} className="shrink-0 text-[#8b5a39]" />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products or categories..."
                autoFocus
                className="w-full bg-transparent py-4 text-sm text-[#422a1c] outline-none placeholder:text-[#9a8b7d]"
              />

              <button type="submit" aria-label="Search products">
                <ArrowRight size={20} className="text-[#60341f]" />
              </button>
            </form>

            {searchTerm.trim() && (
              <div className="mx-auto mt-3 w-full max-w-2xl overflow-hidden bg-[#fffaf3] text-[#422a1c]">
                {matchingProducts.length > 0 ? (
                  <>
                    <p className="px-4 py-3 text-[10px] font-bold uppercase tracking-[1.5px] text-[#a36c43]">
                      Matching Products
                    </p>

                    {matchingProducts.map((product, index) => (
                      <button
                        key={product.id ?? `${product.name}-${index}`}
                        type="button"
                        onClick={() => openProductSearch(product)}
                        className="flex w-full items-center gap-4 border-t border-[#eee3d7] px-4 py-3 text-left transition hover:bg-[#f5eee5]"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden bg-[#f1e8dd]">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-contain p-1"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold">
                            {product.name}
                          </p>
                          <p className="mt-1 text-[10px] text-[#8b7765]">
                            {product.category}
                          </p>
                        </div>

                        <ArrowRight size={17} className="text-[#a36c43]" />
                      </button>
                    ))}
                  </>
                ) : (
                  <div className="px-4 py-6 text-center">
                    <p className="font-serif text-lg">No products found</p>
                    <p className="mt-1 text-xs text-[#806d5d]">
                      Try another product name or category.
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleSearch}
                  className="flex w-full items-center justify-center gap-2 border-t border-[#eee3d7] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#60341f] hover:bg-[#f5eee5]"
                >
                  View all search results
                  <ArrowRight size={15} />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Desktop Navigation */}
        <nav className="hidden items-center justify-center gap-7 border-t border-white/15 px-4 py-4 lg:flex xl:gap-10">
          <Link
            to="/"
            className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[1px] text-white/90 transition hover:text-[#eac69e] xl:text-[11px]"
          >
            Home
          </Link>

          <Link
            to="/shop"
            className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[1px] text-white/90 transition hover:text-[#eac69e] xl:text-[11px]"
          >
            Categories
          </Link>

          {links.slice(1).map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[1px] text-white/90 transition hover:text-[#eac69e] xl:text-[11px]"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div
            className="fixed inset-0 top-0 z-[60] bg-black/50 lg:hidden"
            onClick={closeMenus}
          >
            <nav
              className="absolute left-0 top-0 flex h-dvh w-[82%] max-w-[350px] flex-col overflow-y-auto bg-[#fbe8df] px-5 pb-8 pt-5 text-[#765239] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >

              {/* Drawer Header */}
              <div className="mb-7 flex items-center justify-between">
                <Link to="/" onClick={closeMenus}>
                  <h2 className="font-serif text-xl font-bold tracking-[2px] text-[#60341f]">
                    VAYURDHAM
                  </h2>

                  <p className="mt-1 text-[8px] tracking-[3px] text-[#a36c43]">
                    NATURE'S FINEST
                  </p>
                </Link>

                <button
                  onClick={closeMenus}
                  aria-label="Close menu"
                  className="rounded-full p-2 text-[#60341f] hover:bg-[#f0d8ca]"
                >
                  <X size={23} />
                </button>
              </div>

              {/* Drawer Search */}
              <form
                onSubmit={handleSearch}
                className="mb-7 flex items-center gap-3 rounded-full bg-[#f0d9cd] px-4"
              >
                <Search size={18} className="shrink-0 text-[#956d4d]" />

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search products..."
                  className="w-full bg-transparent py-3 text-sm text-[#60341f] outline-none placeholder:text-[#a58c79]"
                />

                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                    aria-label="Clear search"
                  >
                    <X size={16} />
                  </button>
                )}
              </form>

              {/* Search Suggestions */}
              {searchTerm.trim() && (
                <div className="mb-5 overflow-hidden rounded-lg bg-white">
                  {matchingProducts.length > 0 ? (
                    matchingProducts.map((product) => (
                      <button
                        key={product.id}
                        onClick={() => openProductSearch(product)}
                        className="flex w-full items-center gap-3 border-b border-[#eee3d7] p-3 text-left"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-10 w-10 object-contain"
                        />

                        <span className="text-xs font-medium text-[#60341f]">
                          {product.name}
                        </span>
                      </button>
                    ))
                  ) : (
                    <p className="p-4 text-xs">No products found.</p>
                  )}
                </div>
              )}

              {/* Home */}
              <Link
                to="/"
                onClick={closeMenus}
                className="mb-5 text-sm font-medium transition hover:text-[#a36c43]"
              >
                Home
              </Link>

              {/* Category Accordion */}
              <div className="border-b border-[#e8d2c4] pb-5">
                <button
                  type="button"
                  onClick={() => setCategoryOpen(!categoryOpen)}
                  aria-expanded={categoryOpen}
                  className="flex w-full items-center justify-between text-sm font-semibold"
                >
                  Category

                  {categoryOpen ? (
                    <ChevronUp size={17} />
                  ) : (
                    <ChevronDown size={17} />
                  )}
                </button>

                {categoryOpen && (
                  <div className="ml-3 mt-4 flex flex-col border-l border-[#dfc8b8]">
                    <Link
                      to="/shop"
                      onClick={closeMenus}
                      className="px-4 py-2 text-[13px] transition hover:text-[#a36c43]"
                    >
                      View all Category
                    </Link>

                    {categories.map((category) => (
                      <button
                        key={category}
                        type="button"
                        onClick={() => openCategory(category)}
                        className="px-4 py-2 text-left text-[13px] transition hover:text-[#a36c43]"
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Other Links */}
              <div className="mt-5 flex flex-col gap-5">
                {links.slice(1).map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={closeMenus}
                    className="text-sm font-medium transition hover:text-[#a36c43]"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              {/* Drawer Bottom */}
              <div className="mt-auto border-t border-[#e8d2c4] pt-5">
                <div className="flex flex-col gap-5">
                  <Link
                    to="/wishlist"
                    onClick={closeMenus}
                    className="flex items-center gap-3 text-sm font-semibold text-[#60341f]"
                  >
                    <Heart size={18} />
                    My Wishlist
                  </Link>

                  <Link
                    to="/cart"
                    onClick={closeMenus}
                    className="flex items-center gap-3 text-sm font-semibold text-[#60341f]"
                  >
                    <ShoppingBag size={18} />
                    Shopping Bag ({cartCount})
                  </Link>
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

export default Navbar;
