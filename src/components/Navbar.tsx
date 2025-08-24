import { useState } from "react";
import { Link, NavLink } from "react-router";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const NavLinks = () => (
    <>
      <NavLink
        to="/books"
        onClick={() => setIsMenuOpen(false)}
        className={({ isActive }) =>
          `font-semibold transition-colors ${
            isActive
              ? "text-slate-900 underline decoration-2 underline-offset-4"
              : "text-slate-600 hover:text-slate-900"
          }`
        }
      >
        All Books
      </NavLink>
      <NavLink
        to="/create-book"
        onClick={() => setIsMenuOpen(false)}
        className={({ isActive }) =>
          `font-semibold transition-colors ${
            isActive
              ? "text-slate-900 underline decoration-2 underline-offset-4"
              : "text-slate-600 hover:text-slate-900"
          }`
        }
      >
        Add Book
      </NavLink>
      <NavLink
        to="/borrow-summary"
        onClick={() => setIsMenuOpen(false)}
        className={({ isActive }) =>
          `font-semibold transition-colors ${
            isActive
              ? "text-slate-900 underline decoration-2 underline-offset-4"
              : "text-slate-600 hover:text-slate-900"
          }`
        }
      >
        Borrow Summary
      </NavLink>
    </>
  );

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <section className="mx-auto flex w-11/12 max-w-screen-xl items-center justify-between gap-4 py-4">
        {/* Logo */}
        <div>
          <Link to="/" className="text-xl font-bold text-slate-900">
            LMS
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <NavLinks />
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            className="p-2 text-slate-900 hover:text-slate-700"
          >
            {isMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
      </section>

      {/* Mobile Menu Panel */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="flex flex-col items-start space-y-4 p-4">
            <NavLinks />
          </div>
        </div>
      )}
    </nav>
  );
}