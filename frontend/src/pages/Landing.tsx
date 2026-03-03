/**
 * Landing Page
 * Home page for non-authenticated users
 */

import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Target,
  Heart,
  TrendingUp,
  MessageCircle,
  Users,
  Sparkles,
} from "lucide-react";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import { ROUTES } from "@/utils/constants";

const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 relative overflow-hidden flex items-center">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, rgba(147, 51, 234, 0.15) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
              Earn Money, Find Purpose,
              <span className="block bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-500 bg-clip-text text-transparent mt-2">
                Grow with Support
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-10">
              QuestWell connects you with meaningful work opportunities while
              providing{" "}
              <span className="text-purple-600 font-semibold">
                24/7 AI emotional support
              </span>{" "}
              to keep you motivated and mentally well on your journey.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
              <Button
                variant="primary"
                size="large"
                onClick={() => navigate(ROUTES.SIGNUP_CHOICE)}
                className="min-w-[220px]"
              >
                Start Your Journey
              </Button>

              <Button
                variant="secondary"
                size="large"
                onClick={() => navigate(ROUTES.LOGIN)}
                className="min-w-[220px]"
              >
                Sign In
              </Button>
            </div>

            <p className="text-sm text-gray-500">
              No credit card required • Join our supportive community today
            </p>
          </div>

          {/* Stats Section */}
          <div className="bg-white rounded-3xl shadow-xl shadow-gray-300/50 p-8 md:p-12 animate-slide-up">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-600 to-fuchsia-600 bg-clip-text text-transparent mb-2">
                  5,000+
                </div>
                <div className="text-gray-600 font-medium">Active Users</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent mb-2">
                  12,000+
                </div>
                <div className="text-gray-600 font-medium">
                  Quests Completed
                </div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent mb-2">
                  Nu. 2M+
                </div>
                <div className="text-gray-600 font-medium">Earnings Paid</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-2">
                  24/7
                </div>
                <div className="text-gray-600 font-medium">AI Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Therapist Highlight Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-500 rounded-3xl p-8 md:p-12 shadow-2xl shadow-purple-500/50">
          <div className="max-w-4xl mx-auto">
            {/* Icon */}
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-6 mx-auto md:mx-0 shadow-lg shadow-purple-300/50">
              <Sparkles className="w-10 h-10 text-white" />
            </div>

            {/* Title */}
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-center md:text-left">
              What Makes Us Different? AI Therapist Support
            </h2>

            {/* Description */}
            <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-6 text-center md:text-left">
              Unlike other platforms, we understand that your mental well-being
              matters just as much as earning money. Our AI companion is here
              24/7 to listen, motivate, and support you through rejections,
              stress, and challenging moments.
            </p>

            {/* CTA */}
            <div className="flex justify-center md:justify-start">
              <button
                onClick={() => navigate(ROUTES.AI_CHAT)}
                className="px-6 py-3 bg-white text-purple-600 font-semibold rounded-full hover:bg-purple-50 hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Try AI Chat Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose QuestWell?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            More than just a task marketplace - we're your support system
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Benefit 1 */}
          <div className="bg-white rounded-2xl p-8 shadow-md shadow-gray-200/50 hover:shadow-xl hover:shadow-purple-200/50 hover:-translate-y-2 transition-all duration-300 border border-gray-100">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-fuchsia-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-purple-300/50">
                <Target size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Find Meaningful Work
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Browse quests that match your skills and interests. From design
                to data entry, find work that fits your life.
              </p>
            </div>
          </div>

          {/* Benefit 2 */}
          <div className="bg-white rounded-2xl p-8 shadow-md shadow-gray-200/50 hover:shadow-xl hover:shadow-pink-200/50 hover:-translate-y-2 transition-all duration-300 border border-gray-100">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-pink-300/50">
                <MessageCircle size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                AI Emotional Support 24/7
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Feeling down? Facing rejection? Our AI therapist is always here
                to listen, motivate you, and help you stay positive.
              </p>
            </div>
          </div>

          {/* Benefit 3 */}
          <div className="bg-white rounded-2xl p-8 shadow-md shadow-gray-200/50 hover:shadow-xl hover:shadow-green-200/50 hover:-translate-y-2 transition-all duration-300 border border-gray-100">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-300/50">
                <TrendingUp size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Track Progress & Earnings
              </h3>
              <p className="text-gray-600 leading-relaxed">
                See your growth with visual dashboards. Track earnings,
                completed quests, and celebrate your achievements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who Is This For */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Built For People Like You
            </h2>
            <p className="text-xl text-gray-600">
              We understand your challenges because we care
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Persona 1 */}
            <div className="bg-gradient-to-br from-white to-purple-50 rounded-2xl p-8 border-2 border-purple-200 shadow-lg shadow-purple-200/50 hover:shadow-xl hover:shadow-purple-300/50 hover:-translate-y-2 transition-all duration-300">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-purple-300/50">
                  <Users size={40} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Recent Graduates
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Build income and skills while job hunting. Get support when
                  facing rejection and stay motivated on your path to success.
                </p>
              </div>
            </div>

            {/* Persona 2 */}
            <div className="bg-gradient-to-br from-white to-pink-50 rounded-2xl p-8 border-2 border-pink-200 shadow-lg shadow-pink-200/50 hover:shadow-xl hover:shadow-pink-300/50 hover:-translate-y-2 transition-all duration-300">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-pink-300/50">
                  <Heart size={40} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  NGO Workers
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Post community quests and find reliable volunteers. Manage
                  projects with ease while making real impact.
                </p>
              </div>
            </div>

            {/* Persona 3 */}
            <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-8 border-2 border-blue-200 shadow-lg shadow-blue-200/50 hover:shadow-xl hover:shadow-blue-300/50 hover:-translate-y-2 transition-all duration-300">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-300/50">
                  <Target size={40} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Students
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Earn money through digital tasks that fit your schedule. Build
                  your portfolio while studying and learning.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-500 rounded-3xl p-12 md:p-16 text-white text-center shadow-2xl shadow-purple-500/50">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl md:text-2xl mb-10 text-white/90 max-w-3xl mx-auto">
            Join our supportive community today. Find quests, earn money, and
            get the support you deserve.
          </p>
          <button
            onClick={() => navigate(ROUTES.SIGNUP_CHOICE)}
            className="px-8 py-4 bg-white text-purple-600 font-semibold text-lg rounded-full hover:bg-purple-50 hover:scale-105 transition-all duration-300 shadow-xl min-w-[240px]"
          >
            Get Started For Free
          </button>
          <p className="mt-6 text-sm text-white/80">
            No credit card required • Start earning within minutes
          </p>
        </div>
      </section>
    </div>
  );
};

export default Landing;
