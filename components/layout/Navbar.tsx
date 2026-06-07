"use client";
import { useState, useRef, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import SearchIcon from "../../app/images/search-icon.png";
import Link from "next/link";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [logoMenuOpen, setLogoMenuOpen] = useState(false);
  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";

  const userMenuRef = useRef<HTMLDivElement>(null);
  const userMenuMobileRef = useRef<HTMLDivElement>(null);
  const logoMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setUserMenuOpen(false);
      }
      if (
        userMenuMobileRef.current &&
        !userMenuMobileRef.current.contains(event.target as Node)
      ) {
        setUserMenuOpen(false); // Close mobile user menu if it was open
      }
      if (
        logoMenuRef.current &&
        !logoMenuRef.current.contains(event.target as Node)
      ) {
        setLogoMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="bg-white text-black border-b border-gray-200 sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 py-2 gap-4">
        {/* Left: Hamburger + Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex flex-col justify-center items-center w-8 h-8 rounded hover:bg-gray-100 focus:outline-none"
            aria-label="Toggle menu"
          >
            <span className="block w-5 h-[2px] bg-black mb-1"></span>
            <span className="block w-5 h-[2px] bg-black mb-1"></span>
            <span className="block w-5 h-[2px] bg-black"></span>
          </button>
          <div className="relative flex items-center" ref={logoMenuRef}>
            <Link
              href="/"
              className="flex items-center font-semibold text-3xl hover:opacity-80 transition whitespace-nowrap text-[#ff4500] tracking-tight pb-1"
            >
              reddit
            </Link>
            <button
              onClick={() => setLogoMenuOpen(!logoMenuOpen)}
              className="ml-1 mt-1 p-0.5 hover:bg-gray-100 rounded focus:outline-none transition"
              aria-label="Open feeds menu"
            >
              <svg
                className={`w-5 h-5 text-gray-500 hover:text-black transition-transform duration-200 ${logoMenuOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Logo Dropdown */}
            <div
              className={`absolute top-full left-0 mt-2 w-56 bg-white border border-gray-200 rounded-md shadow-lg py-2 z-50 transition-all duration-200 origin-top ${logoMenuOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"}`}
            >
              <div className="px-4 py-1 text-xs text-gray-500 uppercase tracking-wider font-semibold">
                Feeds
              </div>
              <Link
                href="/"
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                onClick={() => setLogoMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/r/popular"
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                onClick={() => setLogoMenuOpen(false)}
              >
                Popular
              </Link>
              <Link
                href="/r/all"
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                onClick={() => setLogoMenuOpen(false)}
              >
                All
              </Link>
            </div>
          </div>
        </div>

        {/* Center: Search Bar */}
        <div className="flex-1 max-w-3xl flex items-center mx-4">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center w-full bg-gray-100 hover:bg-white border border-transparent rounded-full px-4 py-2.5 gap-2 hover:border-blue-500 focus-within:bg-white focus-within:border-blue-500 transition-colors"
          >
            <svg
              className="w-5 h-5 text-black"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              name="search"
              autoComplete="on"
              placeholder="Search Reddit"
              className="flex-1 bg-transparent outline-none text-sm placeholder-gray-500 text-black"
            />
          </form>
        </div>

        {/* Right: Auth */}
        <div className="flex items-center gap-3">
          {/* Desktop Auth */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated && session?.user ? (
              <div className="relative" ref={userMenuRef}>
                <div
                  className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 p-1 pr-2 rounded transition"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                >
                  <div className="relative">
                    {session.user.image ? (
                      <img
                        src={session.user.image}
                        alt={session.user.name ?? "avatar"}
                        className="w-8 h-8 rounded-full bg-gray-100"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                        <svg
                          className="w-5 h-5 text-gray-500"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}
                    <span className="absolute bottom-0 right-0 block w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></span>
                  </div>
                  <svg
                    className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${userMenuOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>

                {/* User Dropdown Desktop */}
                <div
                  className={`absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-50 transition-all duration-200 origin-top-right ${userMenuOpen ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none"}`}
                >
                  <div className="px-4 py-2 border-b border-gray-200">
                    <p className="text-sm text-black font-semibold truncate">
                      {session.user.name}
                    </p>
                  </div>
                  <Link
                    href="/profile"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  <Link
                    href="/settings"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    Settings
                  </Link>
                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 w-full text-left"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-1.5 text-sm font-semibold bg-[#ff4500] text-white rounded-full hover:bg-[#ff5722] transition"
                >
                  Log In
                </Link>
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-300 transition">
                    <svg
                      className="w-5 h-5 text-gray-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Mobile Auth */}
          <div className="lg:hidden flex items-center gap-3">
            {isAuthenticated && session?.user ? (
              <div className="relative" ref={userMenuMobileRef}>
                <div
                  className="relative cursor-pointer"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                >
                  {session.user.image ? (
                    <img
                      src={session.user.image}
                      alt={session.user.name ?? "avatar"}
                      className="w-8 h-8 rounded-full"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-gray-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  )}
                  <span className="absolute bottom-0 right-0 block w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></span>
                </div>

                {/* User Dropdown Mobile */}
                <div
                  className={`absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-50 transition-all duration-200 origin-top-right ${userMenuOpen ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none"}`}
                >
                  <div className="px-4 py-2 border-b border-gray-200">
                    <p className="text-sm text-black font-semibold truncate">
                      {session.user.name}
                    </p>
                  </div>
                  <Link
                    href="/profile"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  <Link
                    href="/settings"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    Settings
                  </Link>
                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 w-full text-left"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-300 transition">
                  <svg
                    className="w-5 h-5 text-gray-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer (Slides from left) */}
      <div
        className={`fixed inset-y-0 left-0 z-[60] w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } lg:hidden flex flex-col`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <span className="font-semibold text-lg">Menu</span>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-1 rounded hover:bg-gray-100 text-gray-500 hover:text-black focus:outline-none"
            aria-label="Close menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="p-4 flex-1 overflow-y-auto space-y-4">
          {!isAuthenticated && (
            <Link
              href="/login"
              className="block w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#ff4500] rounded-full hover:bg-[#ff5722] transition text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Log In
            </Link>
          )}

          {/* Additional mobile menu links can go here */}
          <div className="py-2">
            <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-2">
              Feeds
            </div>
            <Link
              href="/"
              className="block py-2 text-sm text-gray-700 hover:text-black"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/r/popular"
              className="block py-2 text-sm text-gray-700 hover:text-black"
              onClick={() => setMobileMenuOpen(false)}
            >
              Popular
            </Link>
          </div>
        </div>
      </div>

      {/* Overlay Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[55] lg:hidden transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </nav>
  );
};

export default Navbar;
