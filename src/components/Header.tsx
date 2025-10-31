import React, { forwardRef, useState } from "react";
import { Menu, BookOpen, LogOut, LayoutDashboard, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const Header = forwardRef<HTMLDivElement>((props, ref) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  // Theme state
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("theme") === "dark");

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <header
      ref={ref}
      className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-colors duration-300"
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <BookOpen className="h-8 w-8 text-primary" />
            <Link
              to="/"
              className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent"
            >
              CodeNeuron
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Home
            </Link>
            <Link
              to="/courses"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Courses
            </Link>
            <Link
              to="/examNotes"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Exams
            </Link>
            {user && (
              <Link
                to="/dashboard"
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Dashboard
              </Link>
            )}
          </nav>

          {/* Right Side Buttons */}
          <div className="flex items-center gap-4 relative">
            {/* Dark/Light Mode Toggle */}
            <Button variant="ghost" size="icon" onClick={toggleDarkMode} className="hidden md:flex">
              {darkMode ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-gray-600" />}
            </Button>

            {/* User Avatar */}
            {user ? (
  <div className="relative">
    <div
  className="w-10 h-10 rounded-full overflow-hidden cursor-pointer border-2 border-gray-300 flex items-center justify-center bg-gray-400"
  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
>
  {user?.profilePicture ? (
    <img
      src={user.profilePicture}
      alt={user.fullName || "User"}
      className="w-full h-full object-cover"
      onError={(e) => {
        e.currentTarget.style.display = "none";
        e.currentTarget.parentElement?.querySelector(".avatar-fallback")?.classList.remove("hidden");
      }}
    />
  ) : null}

  <span className={`avatar-fallback ${user?.profilePicture ? "hidden" : ""} font-semibold text-white text-lg`}>
    {user?.fullName?.charAt(0).toUpperCase() ||
      user?.email?.charAt(0).toUpperCase() ||
      "U"}
  </span>
</div>

          {isUserMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow-lg py-2 z-50">
              <p className="px-4 py-2 text-sm text-gray-700">{user.fullName}</p>
              <p className="px-4 py-2 text-sm text-gray-500">{user.email}</p>
              <hr className="my-1" />
              <button
                onClick={() => {
                  signOut();
                  navigate("/auth");
                }}
                className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-100"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      ) : (
        <Button size="sm" className="hidden md:flex" onClick={() => navigate("/auth")}>
          Sign In
        </Button>
      )}


            {/* Mobile Menu Button */}
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t animate-fade-in">
            <Link
              to="/"
              className="block text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/courses"
              className="block text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Courses
            </Link>
            <Link
              to="/examNotes"
              className="block text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Exams
            </Link>
            {user && (
              <Link
                to="/dashboard"
                className="block text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Dashboard
              </Link>
            )}
            <div className="flex flex-col gap-2 pt-4">
              {user ? (
                <Button variant="ghost" size="sm" onClick={signOut}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              ) : (
                <Button size="sm" onClick={() => navigate("/auth")}>
                  Sign In
                </Button>
              )}
              {/* Dark/Light mode for mobile */}
              <Button variant="ghost" size="sm" onClick={toggleDarkMode} className="mt-2 flex items-center gap-2">
                {darkMode ? <Sun className="h-4 w-4 text-yellow-400" /> : <Moon className="h-4 w-4 text-gray-600" />}
                {darkMode ? "Light Mode" : "Dark Mode"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
});

Header.displayName = "Header";
export default Header;
