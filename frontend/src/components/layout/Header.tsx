/**
 * Header Component
 * Main navigation header with logo and menu
 */

import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  MessageCircle,
  User,
  Settings as SettingsIcon,
  LogOut,
  LayoutDashboard,
} from "lucide-react";
import { ROUTES } from "@/utils/constants";
import Button from "../common/Button";
import NotificationBell from "../features/NotificationBell";

interface HeaderProps {
  isAuthenticated?: boolean;
  user?: {
    fullName: string;
    profilePicture?: string;
    role: "quest_taker" | "quest_creator";
  };
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  isAuthenticated = false,
  user,
  onLogout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    if (onLogout) onLogout();
    navigate(ROUTES.HOME);
  };

  return (
    <header className="bg-white shadow-soft sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to={ROUTES.HOME} className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">Q</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              QuestWell
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {isAuthenticated ? (
              <>
                {user?.role === "quest_taker" && (
                  <Link
                    to={ROUTES.BROWSE_QUESTS}
                    className={`font-medium transition-colors ${
                      isActive(ROUTES.BROWSE_QUESTS)
                        ? "text-primary-600"
                        : "text-gray-700 hover:text-primary-600"
                    }`}
                  >
                    Browse Quests
                  </Link>
                )}

                {user?.role === "quest_creator" && (
                  <Link
                    to={ROUTES.CREATE_QUEST}
                    className={`font-medium transition-colors ${
                      isActive(ROUTES.CREATE_QUEST)
                        ? "text-primary-600"
                        : "text-gray-700 hover:text-primary-600"
                    }`}
                  >
                    Create Quest
                  </Link>
                )}

                <Link
                  to={ROUTES.AI_CHAT}
                  className={`flex items-center gap-2 font-medium transition-colors ${
                    isActive(ROUTES.AI_CHAT)
                      ? "text-primary-600"
                      : "text-gray-700 hover:text-primary-600"
                  }`}
                >
                  <MessageCircle size={20} />
                  AI Chat
                </Link>

                <Link
                  to={ROUTES.DASHBOARD}
                  className={`flex items-center gap-2 font-medium transition-colors ${
                    isActive(ROUTES.DASHBOARD)
                      ? "text-primary-600"
                      : "text-gray-700 hover:text-primary-600"
                  }`}
                >
                  <LayoutDashboard size={20} />
                  Dashboard
                </Link>

                {/* Notification Bell */}
                <NotificationBell />

                {/* Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                    className="flex items-center gap-2 focus:outline-none"
                  >
                    {user?.profilePicture ? (
                      <img
                        src={user.profilePicture}
                        alt={user.fullName}
                        className="w-10 h-10 rounded-full object-cover border-2 border-primary-600"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white font-semibold">
                        {user?.fullName.charAt(0)}
                      </div>
                    )}
                  </button>

                  {profileMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 border border-gray-100">
                      <Link
                        to={ROUTES.MY_PROFILE}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 transition-colors"
                        onClick={() => setProfileMenuOpen(false)}
                      >
                        <User size={18} />
                        Profile
                      </Link>
                      <Link
                        to={ROUTES.SETTINGS}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 transition-colors"
                        onClick={() => setProfileMenuOpen(false)}
                      >
                        <SettingsIcon size={18} />
                        Settings
                      </Link>
                      <hr className="my-2" />
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 transition-colors w-full text-left text-red-600"
                      >
                        <LogOut size={18} />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link
                  to={ROUTES.LOGIN}
                  className="font-medium text-gray-700 hover:text-primary-600 transition-colors"
                >
                  Login
                </Link>
                <Button
                  variant="primary"
                  onClick={() => navigate(ROUTES.SIGNUP_CHOICE)}
                >
                  Get Started
                </Button>
              </>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-primary-600"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <nav className="px-4 py-4 space-y-3">
            {isAuthenticated ? (
              <>
                {user?.role === "quest_taker" && (
                  <Link
                    to={ROUTES.BROWSE_QUESTS}
                    className="block py-2 font-medium text-gray-700 hover:text-primary-600"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Browse Quests
                  </Link>
                )}

                {user?.role === "quest_creator" && (
                  <Link
                    to={ROUTES.CREATE_QUEST}
                    className="block py-2 font-medium text-gray-700 hover:text-primary-600"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Create Quest
                  </Link>
                )}

                <Link
                  to={ROUTES.AI_CHAT}
                  className="block py-2 font-medium text-gray-700 hover:text-primary-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  AI Chat
                </Link>

                <Link
                  to={ROUTES.DASHBOARD}
                  className="block py-2 font-medium text-gray-700 hover:text-primary-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>

                <Link
                  to={ROUTES.MY_PROFILE}
                  className="block py-2 font-medium text-gray-700 hover:text-primary-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Profile
                </Link>

                <Link
                  to={ROUTES.SETTINGS}
                  className="block py-2 font-medium text-gray-700 hover:text-primary-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Settings
                </Link>

                <button
                  onClick={handleLogout}
                  className="block py-2 font-medium text-red-600 hover:text-red-700 w-full text-left"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to={ROUTES.LOGIN}
                  className="block py-2 font-medium text-gray-700 hover:text-primary-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Button
                  variant="primary"
                  fullWidth
                  onClick={() => {
                    navigate(ROUTES.SIGNUP_CHOICE);
                    setMobileMenuOpen(false);
                  }}
                >
                  Get Started
                </Button>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
