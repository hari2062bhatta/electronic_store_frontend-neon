
import { useContext, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { IoIosSearch } from "react-icons/io";
import { CiHeart, CiUser } from "react-icons/ci";
import { FaShoppingCart } from "react-icons/fa";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { authContext } from "../context/AuthContext";
import { cartContext } from "../context/CartContext";
import toast from "react-hot-toast";

const iconClass =
  "rounded-full p-2 text-gray-700 transition hover:bg-[#f1f7f9] hover:text-[#1e697b]";

const SearchBox = ({ className }: { className: string }) => (
  <label
    className={`items-center gap-2 rounded-full bg-gray-100 px-4 py-2 focus-within:ring-2 focus-within:ring-[#1e697b] ${className}`}
  >
    <IoIosSearch size={18} className="shrink-0 text-gray-500" />

    <input
      type="search"
      aria-label="Search products"
      placeholder="Search products"
      className="w-full min-w-0 bg-transparent text-sm outline-none"
    />
  </label>
);

const Navbar = () => {
  const { user, logout } = useContext(authContext)!;
  const { carts, getCarts } = useContext(cartContext)!;

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if(user){
      getCarts();
    }
  }, [user]);

  const handleLogout = () => {
    toast((t) => (
      <div>
        <p>Are you sure you want to logout?</p>

        <div className="flex gap-2 mt-3">
          <button
            onClick={async () => {
              toast.dismiss(t.id);
              await logout();
              setIsMenuOpen(false);
            }}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Yes, Logout
          </button>

          <button
            onClick={() => toast.dismiss(t.id)}
            className="bg-gray-300 px-3 py-1 rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    ));
  };

  const closeMenu = () => setIsMenuOpen(false);

  const firstName = user?.fullName?.split(" ")[0] || "Profile";

  const cartCount = carts.reduce(
    (sum, cart) => sum + cart.qty,
    0
  );

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white">

      {/* Main Navbar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <NavLink
          to="/"
          onClick={closeMenu}
          className="shrink-0 text-xl font-extrabold tracking-tight text-[#0f3d4a] sm:text-2xl"
        >
          Exclusive
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-full px-4 py-2 text-sm ${
                isActive
                  ? "bg-[#f1f7f9] text-[#1e697b]"
                  : "text-gray-600 hover:text-[#1e697b]"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className="rounded-full px-4 py-2 text-sm text-gray-600 hover:text-[#1e697b]"
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className="rounded-full px-4 py-2 text-sm text-gray-600 hover:text-[#1e697b]"
          >
            Contact
          </NavLink>

        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-2">

          <SearchBox className="hidden w-52 sm:flex" />

          {/* Wishlist */}
          <NavLink
            to="/wishlist"
            aria-label="Wishlist"
            className={iconClass}
          >
            <CiHeart size={24} />
          </NavLink>

          {/* Cart */}
         {
          user?.email &&  <NavLink
            to="/cart"
            aria-label={`Shopping cart, ${cartCount} items`}
            className={`relative ${iconClass}`}
          >
            <FaShoppingCart size={20} />

            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D95103] px-1 text-[11px] font-bold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </NavLink>
         }

          {/* Desktop Account */}
          <div className="hidden items-center gap-2 lg:flex">

            {user?.email ? (
              <>
                <NavLink
                  to="/profile"
                  className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#1e697b]"
                >
                  <CiUser size={20} />
                  <span className="max-w-24 truncate">
                    {firstName}
                  </span>
                </NavLink>

                <button
                  onClick={handleLogout}
                  className="rounded-full bg-[#1e697b] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0f3d4a]"
                >
                  Logout
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                className="rounded-full bg-[#1e697b] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0f3d4a]"
              >
                Login
              </NavLink>
            )}

          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden ${iconClass}`}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <HiOutlineX size={24} />
            ) : (
              <HiOutlineMenu size={24} />
            )}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-gray-100 px-4 py-3 lg:hidden">

          <SearchBox className="mb-2 flex sm:hidden" />

          <div className="flex flex-col gap-2">

            <NavLink to="/" onClick={closeMenu}>
              Home
            </NavLink>

            <NavLink to="/about" onClick={closeMenu}>
              About
            </NavLink>

            <NavLink to="/contact" onClick={closeMenu}>
              Contact
            </NavLink>

            {user?.email ? (
              <>
                <NavLink to="/profile" onClick={closeMenu}>
                  <CiUser className="inline" size={20} />
                  {" "}{firstName}
                </NavLink>

                <button
                  onClick={handleLogout}
                  className="text-left text-gray-700"
                >
                  Logout
                </button>
              </>
            ) : (
              <NavLink to="/login" onClick={closeMenu}>
                Login
              </NavLink>
            )}

          </div>
        </div>
      )}

    </nav>
  );
};

export default Navbar;
