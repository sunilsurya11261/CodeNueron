import React, { forwardRef, useState, useEffect, useRef } from "react";
import { Menu, Search, BookOpen, LogOut, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const Header = forwardRef((props, ref) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const menuRef = useRef(null);

  // ✅ Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

      useEffect(() => {
        window.scrollTo(0, 0);
      }, []);

  return (
    <header
      ref={ref}
      className="sticky top-0 z-50 w-full border-b bg-white/90 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* ---------- Left: Logo ---------- */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate("/") 
            }
            
          >
            <BookOpen className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              CodeNeuron
            </span>
          </div>

          {/* ---------- Center: Search Bar ---------- */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-md mx-4"
          >
            <div className="relative w-full">
              <Search
                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 cursor-pointer"
                onClick={handleSearch}
              />
              <Input
                type="search"
                placeholder="Search by topic or code"
                className="w-full pl-10 border-gray-300 focus:ring-primary focus:border-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </form>

          {/* ---------- Right: Navigation + User ---------- */}
          <div className="flex items-center gap-4 relative">
            {/* Greeting instead of Dashboard */}
            {user && (
              <span
                className="hidden md:block text-sm font-medium text-gray-700 hover:text-primary transition-colors cursor-pointer"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              >
                {user.fullName
                  ? `Hi, ${user.fullName.split(" ")[0]} 👋`
                  : "Hi, User 👋"}
              </span>
            )}

            {/* ---------- User Avatar ---------- */}
            {user ? (
              <div className="relative" ref={menuRef}>
                <div
                  className="w-10 h-10 rounded-full overflow-hidden cursor-pointer border-2 border-gray-300 flex items-center justify-center bg-gray-400 hover:scale-105 transition-transform duration-200"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                >
                  {user?.profilePicture ? (
                    <img
                      src={user.profilePicture}
                      alt={user.fullName || "User"}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.parentElement
                          ?.querySelector(".avatar-fallback")
                          ?.classList.remove("hidden");
                      }}
                    />
                  ) : (
                    <span className="avatar-fallback font-semibold text-white text-lg">
                      {user?.fullName?.charAt(0).toUpperCase() ||
                        user?.email?.charAt(0).toUpperCase() ||
                        "U"}
                    </span>
                  )}
                </div>

                {/* ---------- Smooth Dropdown ---------- */}
                <div
                  className={`absolute right-0 mt-3 w-52 bg-white/95 border border-gray-100 rounded-2xl shadow-xl backdrop-blur-lg transform transition-all duration-200 origin-top-right ${
                    isUserMenuOpen
                      ? "scale-100 opacity-100 visible"
                      : "scale-95 opacity-0 invisible"
                  }`}
                >
                  <button
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      navigate("/dashboard");
                    }}
                    className="w-full text-left px-5 py-3 text-sm text-gray-700 hover:bg-gray-50 flex items-center rounded-t-2xl transition-colors"
                  >
                    <PlayCircle className="h-4 w-4 mr-2 text-primary" />
                    Dashboard
                  </button>

                  <hr className="border-gray-200" />

                  <button
                    onClick={() => {
                      signOut();
                      navigate("/auth");
                    }}
                    className="w-full text-left px-5 py-3 text-sm text-red-500 hover:bg-gray-50 flex items-center rounded-b-2xl transition-colors"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <Button
                size="sm"
                className="hidden md:flex"
                onClick={() => navigate("/auth")}
              >
                Sign In
              </Button>
            )}

            {/* ---------- Mobile Menu Button ---------- */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* ---------- Mobile Menu ---------- */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t animate-fade-in">
            <form onSubmit={handleSearch} className="relative w-full">
              <Search
                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 cursor-pointer"
                onClick={handleSearch}
              />
              <Input
                type="search"
                placeholder="Search..."
                className="w-full pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>

            {user && (
              <>
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    navigate("/dashboard");
                  }}
                  className="block w-full text-left text-sm font-medium text-gray-700 hover:text-primary transition-colors px-2"
                >
                  Dashboard
                </button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsMenuOpen(false);
                    signOut();
                  }}
                  className="w-full justify-start text-red-500"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </>
            )}

            {!user && (
              <Button size="sm" onClick={() => navigate("/auth")}>
                Sign In
              </Button>
            )}
          </div>
        )}
      </div>
    </header>
  );
});

Header.displayName = "Header";
export default Header;
