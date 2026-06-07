import { Link, useNavigate, useLocation } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useShop } from "../../context/ShopContext";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { isAuthenticated, isAdmin } = useAuth();
  const { cartCount, wishlistCount } = useShop();

  const handleAdminClick = () => {
    if (isAuthenticated && isAdmin) {
      navigate("/admin");
    } else {
      navigate("/login", {
        state: { from: "/admin" },
      });
    }
  };

  const handleSectionClick = (sectionId) => {
    if (location.pathname !== "/") {
      navigate(`/#${sectionId}`);

      setTimeout(() => {
        const section = document.getElementById(sectionId);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      {/* Top Offer Bar */}
      <div className="bg-pink-50 text-center text-sm py-2 text-slate-800">
        ✨ Free Shipping on Orders Over PKR 5,000 | Use Code:
        <span className="text-pink-500 font-semibold"> GLAM15</span>
      </div>

      {/* Main Navbar */}
      <nav className="max-w-7xl mx-auto px-6 md:px-8 py-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="font-serif text-4xl font-bold italic">
          <span className="text-pink-500">Glam</span>
          <span className="text-slate-900">Cart</span>
        </Link>

        {/* Links */}
        <ul className="hidden md:flex items-center gap-9 text-base font-semibold text-slate-900">
          <li>
            <Link to="/" className="text-pink-500 hover:text-pink-600">
              Home
            </Link>
          </li>

          <li>
            <button
              type="button"
              onClick={() => handleSectionClick("products")}
              className="hover:text-pink-500 transition"
            >
              Shop
            </button>
          </li>

          <li>
            <button
              type="button"
              onClick={() => handleSectionClick("categories")}
              className="hover:text-pink-500 transition"
            >
              Categories
            </button>
          </li>

          <li>
            <button
              type="button"
              onClick={() => handleSectionClick("contact")}
              className="hover:text-pink-500 transition"
            >
              Contact
            </button>
          </li>

          <li>
            <button
              type="button"
              onClick={handleAdminClick}
              className="font-semibold text-pink-500 hover:text-pink-600 transition"
            >
              Admin
            </button>
          </li>
        </ul>

        {/* Wishlist + Cart Icons */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => navigate("/wishlist")}
            className="relative text-slate-900 hover:text-pink-500 transition"
            aria-label="Open wishlist"
          >
            <Heart size={30} strokeWidth={2.4} />

            <span className="absolute -right-3 -top-3 flex h-6 w-6 items-center justify-center rounded-full bg-pink-500 text-xs font-bold text-white">
              {wishlistCount || 0}
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate("/cart")}
            className="relative text-slate-900 hover:text-pink-500 transition"
            aria-label="Open cart"
          >
            <ShoppingBag size={30} strokeWidth={2.4} />

            <span className="absolute -right-3 -top-3 flex h-6 w-6 items-center justify-center rounded-full bg-pink-500 text-xs font-bold text-white">
              {cartCount || 0}
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;