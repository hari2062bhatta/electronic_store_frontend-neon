
import { NavLink } from "react-router-dom";
import { IoIosSearch } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { FaShoppingCart } from "react-icons/fa";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

const Navbar = () => {
  return (
    <nav className="relative z-50 border-b border-gray-200 bg-white">

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <NavLink
          to="/"
          className="shrink-0 text-xl font-bold tracking-wide text-gray-900 sm:text-2xl"
        >
          Exclusive
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-8">

          {[
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
            { name: "Contact", path: "/contact" },
            { name: "Login", path: "/login" },
          ].map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm transition-colors hover:text-red-500 ${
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

          {/* Search */}
          <div className="hidden items-center rounded-md bg-gray-100 px-3 py-2 sm:flex">
            <input
              type="text"
              placeholder="Search products..."
              className="w-28 bg-transparent text-sm outline-none placeholder:text-gray-500 md:w-36 lg:w-44"
            />
            <IoIosSearch size={20} className="text-gray-700" />
          </div>

          {/* Wishlist */}
          <NavLink
            to="/wishlist"
            className="text-gray-700 transition hover:text-red-500"
            aria-label="Wishlist"
          >
            <CiHeart size={27} />
          </NavLink>

          {/* Cart */}
          <NavLink
            to="/cart"
            className="relative text-gray-700 transition hover:text-red-500"
            aria-label="Shopping cart"
          >
            <FaShoppingCart size={21} />

            <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-semibold text-white">
              0
            </span>
          </NavLink>

          {/* Profile */}
          <NavLink
            to="/profile"
            className="hidden rounded-full bg-blue-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-600 sm:block"
          >
            Profile
          </NavLink>

          {/* Mobile Menu Icon - UI only */}
          <button
            type="button"
            className="text-gray-800 transition hover:text-red-500 lg:hidden"
            aria-label="Open menu"
          >
            <HiOutlineMenu size={27} />
          </button>

        </div>
      </div>

      {/* Mobile Navigation UI */}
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

          {[
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
            { name: "Contact", path: "/contact" },
            { name: "Login", path: "/login" },
            { name: "Profile", path: "/profile" },
          ].map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `rounded-md px-3 py-3 text-sm transition hover:bg-gray-100 ${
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

    </nav>
  );
};

export default Navbar;
