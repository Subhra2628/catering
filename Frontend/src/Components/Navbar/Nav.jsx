import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-md z-50">
      
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img
          src="Logo.jpg"
          alt="Catering Service Logo"
          className="h-8 w-8 object-contain rounded-full"
        />
        <h1 className="text-xl font-bold">
          <NavLink to="/">Catering Service</NavLink>
        </h1>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex space-x-6 text-sm font-medium">
        {["/", "/book", "/members", "/about"].map((path, index) => {
          const label = ["Home", "Book", "Members", "About"][index];
          return (
            <li key={path}>
              <NavLink
                to={path}
                end={path === "/"}
                className={({ isActive }) =>
                  isActive
                    ? "text-yellow-400 font-bold transition-colors"
                    : "hover:text-yellow-400 transition-colors"
                }
              >
                {label}
              </NavLink>
            </li>
          );
        })}
         <li>
    <Link
      to="/admin-dashboard"
      className="px-3 py-1 bg-red-400 text-white rounded hover:bg-red-600"
    >
      Admin Dashboard
    </Link>
  </li>
     </ul>
      {/* Mobile Hamburger */}
      <div className="md:hidden flex items-center">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="absolute top-full left-0 w-full bg-gray-900 text-white flex flex-col items-center space-y-4 py-4 md:hidden shadow-lg">
          {["/", "/book", "/members", "/about", ].map((path, index) => {
            const label = ["Home", "Book", "Members", "About",][index];
            return (
              <li key={path}>
                <NavLink
                  to={path}
                  end={path === "/"}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "text-yellow-400 font-bold transition-colors"
                      : "hover:text-yellow-400 transition-colors"
                  }
                >
                  {label}
                </NavLink>
              </li>
            );
          })}
         <Link
      to="/admin-dashboard"
  
  className="px-2 py-2 text-sm bg-red-400 text-white rounded hover:bg-red-600"
>
  Admin Dashboard
</Link>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;