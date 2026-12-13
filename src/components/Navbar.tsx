
import { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { IoIosSearch } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { FaShoppingCart } from "react-icons/fa";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { authContext } from "../context/AuthContext";

const Navbar = () => {
  const {user}=useContext(authContext)!
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
     user?.email? { name: "Login", path: "/login" }: { name: "Logout", path: "logout" },
    { name: "Profile", path: "/profile" },
  ];

  return (
    <nav className="relative z-50 border-b border-gray-200 bg-white">

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <NavLink
          to="/"
          className="shrink-0 text-xl font-bold text-gray-900 sm:text-2xl"
        >
          Exclusive
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex">
          {links.slice(0, 4).map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm hover:text-red-500 ${
                  isActive
                    ? "border-b-2 border-red-500 pb-1 font-medium text-red-500"
                    : "text-gray-700"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3 sm:gap-5">

          {/* Desktop Search */}
          <div className="hidden items-center rounded-md bg-gray-100 px-3 py-2 sm:flex">
            <input
              type="text"
              placeholder="Search products..."
              className="w-28 bg-transparent text-sm outline-none md:w-36"
            />
            <IoIosSearch size={20} />
          </div>

          {/* Wishlist */}
          <NavLink to="/wishlist" aria-label="Wishlist">
            <CiHeart size={27} />
          </NavLink>

          {/* Cart */}
          <NavLink to="/cart" className="relative" aria-label="Shopping cart">
            <FaShoppingCart size={21} />
            <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs text-white">
              0
            </span>
          </NavLink>

          {/* Desktop Profile */}
          <NavLink
            to="/profile"
            className="hidden rounded-full bg-blue-500 px-3 py-2 text-sm font-semibold text-white sm:block"
          >
            Profile
          </NavLink>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-800 hover:text-red-500 lg:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <HiOutlineX size={27} />
            ) : (
              <HiOutlineMenu size={27} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 lg:hidden">

          {/* Mobile Search */}
          <div className="mb-3 flex items-center rounded-md bg-gray-100 px-3 py-2 sm:hidden">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-transparent text-sm outline-none"
            />
            <IoIosSearch size={20} />
          </div>

          {/* Mobile Links */}
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-sm hover:bg-gray-100 ${
                    isActive
                      ? "font-semibold text-red-500"
                      : "text-gray-700"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}

    </nav>
  );
};

export default Navbar;
