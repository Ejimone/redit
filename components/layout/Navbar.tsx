"use client";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import SearchIcon from "../../app/images/search-icon.png";
import Link from "next/link";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";

  return (
    <nav className="bg-gray-900 text-white border-b border-gray-800 sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 py-3 gap-4">
        {/* Left: Hamburger + Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex flex-col gap-1.5 focus:outline-none"
            aria-label="Toggle menu"
          >
            <span className="block w-6 h-0.5 bg-white"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
          </button>
          <Link
            href="/"
            className="font-bold text-xl hover:opacity-80 transition whitespace-nowrap"
          >
            reddit
          </Link>
        </div>

        {/* Center: Search Bar */}
        <div className="flex-1 max-w-2xl flex items-center">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center w-full bg-gray-800 border border-gray-700 rounded-full px-4 py-2 gap-2 hover:border-gray-600 transition focus-within:border-orange-500"
          >
            <img src={SearchIcon.src} alt="search" className="w-5 h-5" />
            <input
              type="text"
              name="search"
              autoComplete="on"
              placeholder="Find anything"
              className="flex-1 bg-transparent outline-none text-sm placeholder-gray-500"
            />
          </form>
        </div>

        {/* Right: Auth */}
        <div className="flex items-center gap-3">
          {/* Desktop Auth */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated && session?.user ? (
              <>
                <div className="flex items-center gap-2">
                  {session.user.image && (
                    <img
                      src={session.user.image}
                      alt={session.user.name ?? "avatar"}
                      className="w-8 h-8 rounded-full border border-gray-700"
                    />
                  )}
                  <span className="text-sm text-gray-300 max-w-[120px] truncate">
                    {session.user.name}
                  </span>
                </div>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="px-5 py-1.5 text-sm font-semibold border border-gray-600 text-gray-300 rounded-full hover:border-red-500 hover:text-red-400 transition"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/signup"
                  className="px-6 py-1.5 text-sm font-semibold border border-orange-500 text-orange-500 rounded-full hover:bg-orange-500 hover:text-white transition"
                >
                  Sign Up
                </Link>
                <Link
                  href="/login"
                  className="px-6 py-1.5 text-sm font-semibold bg-orange-500 text-white rounded-full hover:bg-orange-600 transition"
                >
                  Log In
                </Link>
              </>
            )}
          </div>

          {/* Mobile Auth */}
          <div className="lg:hidden flex gap-2">
            {isAuthenticated && session?.user ? (
              <>
                {session.user.image && (
                  <img
                    src={session.user.image}
                    alt={session.user.name ?? "avatar"}
                    className="w-8 h-8 rounded-full border border-gray-700"
                  />
                )}
              </>
            ) : (
              <Link
                href="/login"
                className="px-4 py-1.5 text-sm font-semibold bg-orange-500 text-white rounded-full hover:bg-orange-600 transition"
              >
                Log In
              </Link>
            )}
          </div>

          {/* Menu Icon */}
          <button className="p-2 hover:bg-gray-800 rounded-full transition">
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-label="More"
            >
              <circle cx="5" cy="12" r="2" />
              <circle cx="12" cy="12" r="2" />
              <circle cx="19" cy="12" r="2" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-gray-800 border-t border-gray-700 px-4 py-3 space-y-2">
          <form
            action="search"
            method="post"
            className="flex items-center w-full bg-gray-700 border border-gray-600 rounded-full px-4 py-2 gap-2 mb-3"
          >
            <img src={SearchIcon.src} alt="search" className="w-4 h-4" />
            <input
              type="text"
              name="search"
              placeholder="Find anything"
              className="flex-1 bg-transparent outline-none text-sm placeholder-gray-400"
            />
          </form>
          {isAuthenticated ? (
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="block w-full px-4 py-2.5 text-sm font-semibold text-red-400 border border-red-500 rounded hover:bg-red-500 hover:text-white transition text-center"
            >
              Sign Out
            </button>
          ) : (
            <Link
              href="/signup"
              className="block px-4 py-2.5 text-sm font-semibold text-orange-500 border border-orange-500 rounded hover:bg-orange-500 hover:text-white transition text-center"
            >
              Sign Up
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
