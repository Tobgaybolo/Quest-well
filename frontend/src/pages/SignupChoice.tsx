/**
 * Signup Choice Page
 * User selects their role before signup
 */

import React from "react";
import { useNavigate } from "react-router-dom";
import { Target, Users, CheckCircle } from "lucide-react";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import { ROUTES } from "@/utils/constants";

const SignupChoice: React.FC = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role: "quest_taker" | "quest_creator") => {
    navigate(ROUTES.SIGNUP, { state: { role } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            How would you like to use{" "}
            <span className="block sm:inline bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-500 bg-clip-text text-transparent mt-2 sm:mt-0">
              QuestWell
            </span>
            ?
          </h1>
          <p className="text-xl text-gray-600">
            Choose your path - you can always change this later
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Quest Taker Card */}
          <div className="bg-gradient-to-br from-white to-purple-50 rounded-3xl p-10 border-2 border-purple-200 shadow-lg shadow-purple-200/50 hover:shadow-2xl hover:shadow-purple-300/50 hover:-translate-y-2 hover:border-purple-400 transition-all duration-300 cursor-pointer group">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-fuchsia-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-purple-400/50 group-hover:scale-110 transition-transform duration-300">
                <Target size={48} className="text-white" />
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                I Want to Work
              </h2>

              <p className="text-lg text-gray-600 mb-8">
                Find tasks, earn money, get support
              </p>

              {/* Benefits */}
              <div className="text-left space-y-4 mb-10">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={16} className="text-green-600" />
                  </div>
                  <p className="text-gray-700 font-medium">
                    Browse quests matching your skills
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={16} className="text-green-600" />
                  </div>
                  <p className="text-gray-700 font-medium">
                    Work on your own schedule
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={16} className="text-green-600" />
                  </div>
                  <p className="text-gray-700 font-medium">
                    Chat with AI when feeling down
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={16} className="text-green-600" />
                  </div>
                  <p className="text-gray-700 font-medium">
                    Build income while job hunting
                  </p>
                </div>
              </div>

              <Button
                variant="primary"
                size="large"
                fullWidth
                onClick={() => handleRoleSelect("quest_taker")}
              >
                Continue as Quest Taker
              </Button>
            </div>
          </div>

          {/* Quest Creator Card */}
          <div className="bg-gradient-to-br from-white to-pink-50 rounded-3xl p-10 border-2 border-pink-200 shadow-lg shadow-pink-200/50 hover:shadow-2xl hover:shadow-pink-300/50 hover:-translate-y-2 hover:border-pink-400 transition-all duration-300 cursor-pointer group">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-pink-400/50 group-hover:scale-110 transition-transform duration-300">
                <Users size={48} className="text-white" />
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                I Need Help
              </h2>

              <p className="text-lg text-gray-600 mb-8">
                Post tasks, find reliable people
              </p>

              {/* Benefits */}
              <div className="text-left space-y-4 mb-10">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={16} className="text-green-600" />
                  </div>
                  <p className="text-gray-700 font-medium">
                    Post community or business tasks
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={16} className="text-green-600" />
                  </div>
                  <p className="text-gray-700 font-medium">
                    Find volunteers or workers quickly
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={16} className="text-green-600" />
                  </div>
                  <p className="text-gray-700 font-medium">
                    Manage your projects easily
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={16} className="text-green-600" />
                  </div>
                  <p className="text-gray-700 font-medium">
                    Support your local community
                  </p>
                </div>
              </div>

              <Button
                variant="primary"
                size="large"
                fullWidth
                onClick={() => handleRoleSelect("quest_creator")}
              >
                Continue as Quest Creator
              </Button>
            </div>
          </div>
        </div>

        {/* Footer Link */}
        <p className="text-center text-gray-600 text-lg">
          Already have an account?{" "}
          <button
            onClick={() => navigate(ROUTES.LOGIN)}
            className="text-purple-600 hover:text-purple-700 font-semibold hover:underline transition-all"
          >
            Sign in instead
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignupChoice;
