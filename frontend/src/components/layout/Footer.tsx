/**
 * Footer Component
 * Site footer with links and information
 */

import React from "react";
import { Link } from "react-router-dom";
import { Heart, MessageCircle, Users, Target } from "lucide-react";
import { ROUTES } from "@/utils/constants";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">Q</span>
              </div>
              <span className="text-2xl font-bold text-white">QuestWell</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Connect, earn, and find support on your journey. We're here to
              help you thrive.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Heart size={16} className="text-pink-500" />
              <span>Made with care for our community</span>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-white font-semibold mb-4">Platform</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to={ROUTES.BROWSE_QUESTS}
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <Target size={16} />
                  Browse Quests
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.CREATE_QUEST}
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <Users size={16} />
                  Post a Quest
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.AI_CHAT}
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <MessageCircle size={16} />
                  AI Support
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.DASHBOARD}
                  className="hover:text-white transition-colors"
                >
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Safety Guidelines
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Community Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Our Mission
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm">
          <p className="text-gray-400">
            © {currentYear} QuestWell. All rights reserved. Built with care for
            everyone seeking support and opportunity.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
