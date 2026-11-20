import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, User, X } from "lucide-react";
import { useCart } from "../Shop/CartContext";

const NAV_ITEMS: { key: string; path: string; label: string }[] = [
  { key: "home", path: "/", label: "Home" },
  { key: "paintings", path: "/paintings", label: "Paintings" },
  { key: "pro-models", path: "/pro-models", label: "Pro Models" },
  { key: "jewelry", path: "/jewelry", label: "Jewelry" },
  { key: "about", path: "/about", label: "About" },
];

const HeaderComponent = () => {
  const { cartItems, openCart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showHeader, setShowHeader] = useState(true);

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const closeMenu = () => setIsMenuOpen(false);
  const closeSearch = () => setIsSearchOpen(false);

  const openMenu = () => {
    setIsMenuOpen(true);
    setShowHeader(true);
  };
  const openSearch = () => {
    setIsSearchOpen(true);
    setShowHeader(true);
  };

  useEffect(() => {
    const isOverlayOpen = isMenuOpen || isSearchOpen;
    document.body.style.overflow = isOverlayOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen, isSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) setQuery("");
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsMenuOpen(false);
      setIsSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const HEADER_HEIGHT = 64;
    let lastScrollY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const isScrollingDown = currentY > lastScrollY;
      const pastHeader = currentY > HEADER_HEIGHT;
      // Hide when scrolling down past the header, show when scrolling up (or near top)
      setShowHeader(!pastHeader || !isScrollingDown);
      lastScrollY = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const results = normalizedQuery
    ? [] // products.filter((product) =>
    //   `${product.title} ${product.category}`
    //     .toLowerCase()
    //     .includes(normalizedQuery)
    // )
    : [];

  const iconButtonClass =
    "flex h-10 w-10 items-center justify-center text-black transition-colors hover:bg-black/5 cursor-pointer";

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: showHeader ? 0 : "-100%" }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-0 left-0 z-[98] w-full border-b border-black/10 bg-white text-black"
      >
        <nav className="relative flex h-14 w-full items-center justify-between px-4 md:px-8">
          <button
            onClick={openMenu}
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            className="flex cursor-pointer items-center gap-2 text-black transition-opacity hover:opacity-60"
          >
            <Menu size={22} strokeWidth={1.75} />
            <span className="hidden font-helvetica text-xs font-[700] uppercase tracking-widest sm:inline">
              Menu
            </span>
          </button>

        <a href='/'>
          <img
            src="/logos/sign.png"
            alt="Cajun Gypsy"
            className="absolute left-1/2 top-1/2 h-9 w-auto -translate-x-1/2 -translate-y-1/2"
          />
          </a>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={openSearch}
              aria-label="Search"
              aria-expanded={isSearchOpen}
              className={iconButtonClass}
            >
              <Search size={20} strokeWidth={1.75} />
            </button>
            <button
              aria-label="Account"
              title="Account"
              className={iconButtonClass}
            >
              <User size={20} strokeWidth={1.75} />
            </button>
            <button
              onClick={openCart}
              aria-label="Open cart"
              className={`${iconButtonClass} relative`}
            >
              <img
                src="/icon/suitcase.webp"
                alt=""
                aria-hidden="true"
                className="h-5 w-5 object-contain"
              />
              {totalItems > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center overflow-hidden rounded-full bg-black px-1 font-helvetica text-[10px] font-[700] leading-none text-white">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={totalItems}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -10, opacity: 0 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                      className="block"
                    >
                      {totalItems}
                    </motion.span>
                  </AnimatePresence>
                </span>
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Menu drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              key="menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeMenu}
              className="fixed inset-0 z-[99] bg-black/30"
            />
            <motion.aside
              key="menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-[100] flex w-[80%] max-w-sm flex-col bg-white text-black shadow-2xl"
            >
              <div className="flex items-center justify-end border-b border-black/10 px-6 py-2.5">
              
                <button
                  onClick={closeMenu}
                  aria-label="Close menu"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center text-black transition-opacity hover:opacity-60"
                >
                  <X size={22} strokeWidth={1.75} />
                </button>
              </div>

              <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-6 py-8">
                {NAV_ITEMS.map((item, i) => (
                  <a
                    key={item.key}
                    href={item.path}
                    onClick={closeMenu}
                    className="group flex items-baseline gap-3 py-2"
                  >
                    <span className="font-helvetica text-[10px] font-[500] tracking-widest text-black/40">
                      0{i + 1}
                    </span>
                    <span className="font-helvetica text-3xl font-[800] uppercase tracking-tight transition-opacity group-hover:opacity-50">
                      {item.label}
                    </span>
                  </a>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Search overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            key="search"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 34, stiffness: 320 }}
            className="fixed inset-0 z-[100] flex flex-col bg-white text-black"
          >
            <div className="flex h-14 items-center justify-between border-b border-black/10 px-4 md:px-8">
              <span className="font-helvetica text-xs font-[700] uppercase tracking-widest">
                Search
              </span>
              <button
                onClick={closeSearch}
                aria-label="Close search"
                className="flex h-10 w-10 cursor-pointer items-center justify-center text-black transition-opacity hover:opacity-60"
              >
                <X size={22} strokeWidth={1.75} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-10 md:px-8">
              <div className="mx-auto w-full max-w-2xl">
                <div className="flex items-center gap-3 border-b border-black pb-4">
                  <Search size={22} strokeWidth={1.75} className="shrink-0 text-black/40" />
                  <input
                    autoFocus
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full bg-transparent font-helvetica text-2xl font-[500] uppercase tracking-tight placeholder:text-black/20 focus:outline-none md:text-4xl"
                  />
                </div>

                {normalizedQuery ? (
                  <p className="mt-8 font-helvetica text-xs uppercase tracking-widest text-black/40">
                    No results for “{query.trim()}”
                  </p>
                ) : (
                  <div className="mt-8">
                    <p className="font-helvetica text-[10px] font-[500] uppercase tracking-widest text-black/40">
                      Quick links
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {NAV_ITEMS.map((item) => (
                        <a
                          key={item.key}
                          href={item.path}
                          onClick={closeSearch}
                          className="border border-black/15 px-4 py-2 font-helvetica text-xs font-[500] uppercase tracking-widest transition-colors hover:bg-black hover:text-white"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default HeaderComponent;