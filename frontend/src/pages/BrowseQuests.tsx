/**
 * Browse Quests Page
 * Main page for Quest Takers to browse available quests
 */

import React, { useEffect } from "react";
import {
  MessageCircle,
  DollarSign,
  CheckCircle,
  TrendingUp,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import QuestCard from "@/components/features/QuestCard";
import QuestFilter from "@/components/features/QuestFilter";
import StatsCard from "@/components/features/StatsCard";
import Button from "@/components/common/Button";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { useQuests } from "@/context/QuestContext";
import { useAuth } from "@/context/AuthContext";
import { ROUTES } from "@/utils/constants";

const BrowseQuests: React.FC = () => {
  const navigate = useNavigate();
  const { quests, filters, setFilters, isLoading } = useQuests();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Browse Quests
            </h1>
            <p className="text-lg text-gray-600">
              Find tasks that match your skills and interests
            </p>
          </div>

          <Button
            variant="secondary"
            onClick={() => navigate(ROUTES.AI_CHAT)}
            className="mt-4 md:mt-0"
          >
            <MessageCircle size={20} className="mr-2" />
            Need Motivation? Talk to AI
          </Button>
        </div>

        {/* Stats Cards */}
        {user && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6 shadow-md shadow-gray-200/50 border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg shadow-green-300/50">
                  <DollarSign size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">
                    Total Earnings
                  </p>
                  <p className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    ${user.totalEarnings || 0}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md shadow-gray-200/50 border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg shadow-purple-300/50">
                  <CheckCircle size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Completed</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {user.completedQuests || 0}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md shadow-gray-200/50 border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-300/50">
                  <TrendingUp size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">
                    In Progress
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {user.questsInProgress || 0}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md shadow-gray-200/50 border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-full flex items-center justify-center shadow-lg shadow-orange-300/50">
                  <CheckCircle size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">
                    Your Rating
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    ⭐ {user.rating.toFixed(1)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="mb-8">
          <QuestFilter filters={filters} onFilterChange={setFilters} />
        </div>

        {/* Quests Grid */}
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <LoadingSpinner size="large" message="Loading quests..." />
          </div>
        ) : quests.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-32 h-32 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <MessageCircle size={64} className="text-purple-500" />
            </div>
            <h3 className="text-4xl font-bold text-gray-900 mb-4">
              No quests yet, but opportunities are coming! 🚀
            </h3>
            <p className="text-lg text-gray-600 mb-3 max-w-xl mx-auto">
              Be the first to grab new quests when they're posted. Our AI will
              match you with the perfect tasks based on your skills.
            </p>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-8 mb-8 max-w-2xl mx-auto">
              <h4 className="font-bold text-gray-900 mb-4">
                💡 Pro Tips While You Wait:
              </h4>
              <ul className="text-left space-y-3">
                <li className="flex gap-3">
                  <span className="text-purple-600 font-bold">1.</span>
                  <span className="text-gray-700">
                    <strong>Complete your profile</strong> — Add a picture and
                    skills to get better matches
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-600 font-bold">2.</span>
                  <span className="text-gray-700">
                    <strong>Chat with AI</strong> — Our assistant can help
                    optimize your profile for faster approvals
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-600 font-bold">3.</span>
                  <span className="text-gray-700">
                    <strong>Enable notifications</strong> — Get alerts the
                    moment a matching quest is posted
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Button
                variant="primary"
                onClick={() => navigate(ROUTES.AI_CHAT)}
              >
                💬 Chat with AI for Guidance
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  setFilters({
                    search: "",
                    category: "all",
                    difficulty: "all",
                    sortBy: "newest",
                  })
                }
              >
                Refresh Quests
              </Button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6 text-base text-gray-600 font-medium">
              Showing {quests.length} quest{quests.length !== 1 ? "s" : ""}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {quests.map((quest) => (
                <QuestCard key={quest.id} quest={quest} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowseQuests;
