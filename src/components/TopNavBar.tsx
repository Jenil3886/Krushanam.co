import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useShop } from "../context/ShopContext";

const navLinks = [
  { to: "/sarees", label: "Sarees" },
  { to: "/fusion", label: "Fusion" },
  { to: "/accessories", label: "Accessories" },
  { to: "/archive", label: "Archive" },
  { to: "/services", label: "Services" },
  { to: "/story", label: "Story" },
];

const TopNavBar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount, wishlistCount } = useShop();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-[#35060a]/8 bg-[#fdf9f3]/88 glass-nav">
      <div className="site-container flex justify-between items-center py-5">
        <div className="flex items-center gap-8">
          <Link
            className="text-2xl font-serif text-[#35060a] tracking-tighter"
            onClick={() => setIsMenuOpen(false)}
            to="/"
          >
            KRUSHANAM.co
          </Link>
          <div className="hidden lg:flex gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                className={`pb-1 text-sm tracking-widest uppercase font-label transition-colors duration-300 ${
                  isActive(link.to)
                    ? "text-[#35060a] border-b border-[#35060a]"
                    : "text-[#1c1c18]/60 hover:text-[#725b27]"
                }`}
                to={link.to}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden xl:flex items-center gap-2 border-b border-outline-variant/40 pb-1">
            <Search className="h-4 w-4 text-on-surface-variant" />
            <input
              className="bg-transparent border-none focus:outline-none focus:ring-0 text-[10px] tracking-[0.2em] w-32 uppercase placeholder:text-on-surface-variant/50"
              placeholder="SEARCH"
              type="text"
            />
          </div>
          <div className="flex gap-4">
            <Link
              to="/wishlist"
              className="relative hover:scale-95 transition-transform duration-200"
            >
              <span
                className="material-symbols-outlined text-on-surface"
                data-icon="favorite"
              >
                favorite
              </span>
              {wishlistCount > 0 ? (
                <span className="absolute -right-2 -top-2 min-w-4 rounded-full bg-secondary px-1 text-[9px] text-on-secondary text-center">
                  {wishlistCount}
                </span>
              ) : null}
            </Link>
            <Link
              to="/cart"
              className="relative hover:scale-95 transition-transform duration-200"
            >
              <span
                className="material-symbols-outlined text-on-surface"
                data-icon="shopping_bag"
              >
                shopping_bag
              </span>
              {cartCount > 0 ? (
                <span className="absolute -right-2 -top-2 min-w-4 rounded-full bg-secondary px-1 text-[9px] text-on-secondary text-center">
                  {cartCount}
                </span>
              ) : null}
            </Link>
            <Link
              to="/profile"
              className="hover:scale-95 transition-transform duration-200"
            >
              <span
                className="material-symbols-outlined text-on-surface"
                data-icon="person"
              >
                person
              </span>
            </Link>
          </div>
          <button
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="lg:hidden text-on-surface"
            onClick={() => setIsMenuOpen((open) => !open)}
            type="button"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>
      {isMenuOpen ? (
        <div className="lg:hidden border-t border-outline-variant/20 bg-surface px-6 py-6">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                className={`text-sm tracking-widest uppercase font-label ${
                  isActive(link.to) ? "text-primary" : "text-on-surface-variant"
                }`}
                onClick={() => setIsMenuOpen(false)}
                to={link.to}
              >
                {link.label}
              </Link>
            ))}
            <Link
              className="text-sm tracking-widest uppercase font-label text-on-surface-variant"
              onClick={() => setIsMenuOpen(false)}
              to="/contact"
            >
              Contact
            </Link>
          </div>
        </div>
      ) : null}
    </nav>
  );
};

export default TopNavBar;
