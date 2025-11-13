import axios from "axios";
import { Heart, MessageCircle, Menu, LogOut } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { removeUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constants";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showProfilePanel, setShowProfilePanel] = useState(false);
  const user = useSelector((state) => state.user);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const navItems = [
    { id: "home", icon: Heart, label: "Discover", path: "/requests" },
    { id: "matches", icon: MessageCircle, label: "Matches", path: "/connections" },
  ];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowProfilePanel(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post(BASE_URL + "/logout", {}, { withCredentials: true });
      dispatch(removeUser());
      setShowProfilePanel(false);
      setIsOpen(false);
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const handleEditProfile = () => {
    setShowProfilePanel(false);
    setIsOpen(false);
    navigate("/profile");
  };

  const isLoginPage = location.pathname === "/login";

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-pink-100 px-4 py-3 sticky top-0 z-50 transition-all duration-300">
      <div className="flex items-center justify-between max-w-5xl mx-auto">
        {/* 🌸 Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer select-none"
          onClick={() => navigate("/feed")}
        >
          <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center">
            <Heart className="w-5 h-5 text-white fill-current" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent">
            Tinder
          </span>
        </div>

        {/* 💻 Desktop Navigation */}
        {!isLoginPage && (
          <div className="hidden md:flex items-center gap-6">
            {navItems.map(({ id, icon: Icon, label, path }) => {
              const isActive = location.pathname === path;
              return (
                <button
                  key={id}
                  onClick={() => {
                    navigate(path);
                    setIsOpen(false);
                  }}
                  className={`flex flex-col items-center gap-1 px-3 py-1 rounded-md transition-all ${
                    isActive
                      ? "text-pink-600 scale-105"
                      : "text-gray-400 hover:text-pink-500"
                  }`}
                >
                  <Icon size={24} />
                  <span className="text-xs font-medium">{label}</span>
                </button>
              );
            })}

            {/* 👤 Profile dropdown (desktop) */}
            {user && (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setShowProfilePanel((prev) => !prev)}
                  className="flex flex-col items-center px-2 py-1 hover:text-pink-500 transition"
                >
                  {user.photoUrl && (
                    <img
                      src={user.photoUrl}
                      alt="Profile"
                      className="w-8 h-8 rounded-full object-cover border border-gray-200"
                    />
                  )}
                  <span className="text-xs font-semibold text-gray-700 mt-1">
                    {user.firstName || "Profile"}
                  </span>
                </button>

                {showProfilePanel && (
                  <div className="absolute right-0 mt-2 w-64 bg-white/95 backdrop-blur-lg border border-gray-200 rounded-2xl shadow-xl p-4 animate-fade-in-down z-50">
                    <div className="flex flex-col items-center gap-3 mb-4">
                      {user.photoUrl && (
                        <img
                          src={user.photoUrl}
                          alt="Profile"
                          className="w-20 h-20 rounded-full object-cover border-2 border-pink-300 shadow-md"
                        />
                      )}
                      <h2 className="text-lg font-bold text-pink-600">
                        {user.firstName || "User"}
                      </h2>
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        onClick={handleEditProfile}
                        className="w-full py-2 bg-pink-500 text-white font-semibold rounded-xl hover:bg-pink-600 transition"
                      >
                        Edit Profile
                      </button>

                      <button
                        onClick={handleLogout}
                        className="w-full py-2 border border-pink-500 rounded-xl text-pink-500 hover:bg-pink-50 transition flex items-center justify-center gap-2"
                      >
                        <LogOut size={16} /> Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* 📱 Mobile Menu Button */}
        {!isLoginPage && (
          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-pink-500 transition"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <Menu size={28} />
          </button>
        )}
      </div>

      {/* 📱 Mobile Navigation */}
      {!isLoginPage && isOpen && (
        <div className="flex flex-col items-center gap-3 mt-3 pb-4 md:hidden animate-fade-in-down">
          {navItems.map(({ id, icon: Icon, label, path }) => {
            const isActive = location.pathname === path;
            return (
              <button
                key={id}
                onClick={() => {
                  navigate(path);
                  setIsOpen(false);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-md w-full transition-all ${
                  isActive
                    ? "text-pink-600 bg-pink-50 scale-105"
                    : "text-gray-700 hover:text-pink-500 hover:bg-pink-50"
                }`}
              >
                <Icon size={20} />
                {label}
              </button>
            );
          })}

          {/* 👤 Mobile Profile */}
          {user && (
            <div className="w-full px-4" ref={dropdownRef}>
              <button
                onClick={() => setShowProfilePanel((prev) => !prev)}
                className="flex flex-col items-center gap-2 py-2 w-full hover:text-pink-500 transition"
              >
                {user.photoUrl && (
                  <img
                    src={user.photoUrl}
                    alt="Profile"
                    className="w-12 h-12 rounded-full object-cover border border-pink-300"
                  />
                )}
                <span className="text-sm font-semibold text-gray-700">
                  {user.firstName || "Profile"}
                </span>
              </button>

              {showProfilePanel && (
                <div className="flex flex-col items-center bg-white/95 backdrop-blur-lg border border-gray-200 rounded-2xl shadow-lg mt-2 p-4 animate-fade-in-down w-full">
                  {user.photoUrl && (
                    <img
                      src={user.photoUrl}
                      alt="Profile"
                      className="w-16 h-16 rounded-full object-cover border-2 border-pink-400 shadow-sm mb-2"
                    />
                  )}
                  <h2 className="text-base font-bold text-pink-600 mb-1">
                    {user.firstName || "User"}
                  </h2>
                  <div className="flex flex-col w-full gap-2">
                    <button
                      onClick={handleEditProfile}
                      className="w-full py-2 bg-pink-500 text-white font-semibold rounded-xl hover:bg-pink-600 transition"
                    >
                      Edit Profile
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full py-2 border border-pink-500 rounded-xl text-pink-500 hover:bg-pink-50 transition flex items-center justify-center gap-2"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
