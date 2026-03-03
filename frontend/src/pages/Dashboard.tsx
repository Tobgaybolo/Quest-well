/**
 * Dashboard Page
 * User dashboard with role-specific stats and quick actions
 */

import React, { useState, useEffect } from "react";
import {
  DollarSign,
  CheckCircle,
  TrendingUp,
  Star,
  MessageCircle,
  Search,
  PlusCircle,
  FileText,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import StatsCard from "@/components/features/StatsCard";
import ProgressChart from "@/components/features/ProgressChart";
import QuestCard from "@/components/features/QuestCard";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import WelcomeModal from "@/components/features/WelcomeModal";
import { useAuth } from "@/context/AuthContext";
import { useQuests } from "@/context/QuestContext";
import { ROUTES, API_ENDPOINTS } from "@/utils/constants";
import { api } from "@/utils/api";

interface RecentActivityItem {
  id: string;
  type: string;
  title: string;
  message: string;
  timestamp: string;
  icon: string;
  color: string;
}

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { quests } = useQuests();
  const navigate = useNavigate();
  const [showWelcome, setShowWelcome] = useState(false);
  const [inProgressCount, setInProgressCount] = useState(0);
  const [activeQuestsCount, setActiveQuestsCount] = useState(0);
  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [recentActivity, setRecentActivity] = useState<RecentActivityItem[]>(
    [],
  );
  const [profileCompleteness, setProfileCompleteness] = useState(0);
  const [successRate, setSuccessRate] = useState(0);
  const [monthlyEarnings, setMonthlyEarnings] = useState(0);
  const [categoryData, setCategoryData] = useState<
    { name: string; value: number }[]
  >([]);

  const isTaker = user?.role === "quest_taker";
  const isCreator = user?.role === "quest_creator";

  // Check if this is first login
  useEffect(() => {
    const firstLoginDone = localStorage.getItem("firstLoginDone");
    if (!firstLoginDone && user) {
      setShowWelcome(true);
    }
  }, [user]);

  // Calculate profile completeness
  useEffect(() => {
    if (!user) return;

    const fields = [
      user.fullName,
      user.email,
      user.bio,
      user.occupation,
      user.age,
      user.profilePicture,
      user.skillLevel,
      user.organizationType,
    ];

    const filledFields = fields.filter(
      (field) => field !== null && field !== undefined && field !== "",
    ).length;
    const percentage = Math.round((filledFields / fields.length) * 100);
    setProfileCompleteness(percentage);
  }, [user]);

  // Calculate category distribution from quests
  useEffect(() => {
    if (quests.length === 0) return;

    const categoryCounts: Record<string, number> = {};
    quests.forEach((quest) => {
      if (quest.category) {
        categoryCounts[quest.category] =
          (categoryCounts[quest.category] || 0) + 1;
      }
    });

    const categoryArray = Object.entries(categoryCounts).map(
      ([name, value]) => ({
        name,
        value,
      }),
    );

    setCategoryData(categoryArray);
  }, [quests]);

  // Fetch real quest counts, success rate, and monthly earnings
  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!user?.id) return;

      try {
        setIsLoadingStats(true);

        if (isTaker) {
          // For takers: fetch applications to calculate stats
          const response = await api.get<{
            success: boolean;
            data: { applications: any[] };
          }>(API_ENDPOINTS.APPLICATIONS.MY_APPLICATIONS);

          const applications = response.data.applications;

          // Count in-progress quests
          const inProgress = applications.filter(
            (app: any) =>
              app.status === "accepted" && app.quest?.status === "IN_PROGRESS",
          ).length;
          setInProgressCount(inProgress);

          // Calculate success rate: completed / accepted applications
          const acceptedApps = applications.filter(
            (app: any) => app.status === "accepted",
          );
          const completedApps = applications.filter(
            (app: any) =>
              app.status === "accepted" && app.quest?.status === "COMPLETED",
          );
          const rate =
            acceptedApps.length > 0
              ? Math.round((completedApps.length / acceptedApps.length) * 100)
              : 0;
          setSuccessRate(rate);

          // Calculate monthly earnings (approximate from total earnings / months since joining)
          const monthsSinceJoining = Math.max(
            1,
            Math.ceil(
              (Date.now() - new Date(user.memberSince).getTime()) /
                (1000 * 60 * 60 * 24 * 30),
            ),
          );
          const avgMonthly =
            Number(user.totalEarnings || 0) / monthsSinceJoining;
          setMonthlyEarnings(Math.round(avgMonthly));
        } else if (isCreator) {
          // For creators: count their quests by status
          const myQuests = quests.filter((q) => q.creatorId === user.id);
          const active = myQuests.filter((q) => q.status === "active").length;
          setActiveQuestsCount(active);

          // For creators, success rate = completed quests / total posted quests
          const completed = myQuests.filter(
            (q) => q.status === "completed",
          ).length;
          const rate =
            myQuests.length > 0
              ? Math.round((completed / myQuests.length) * 100)
              : 0;
          setSuccessRate(rate);

          // Monthly earnings calculation
          const monthsSinceJoining = Math.max(
            1,
            Math.ceil(
              (Date.now() - new Date(user.memberSince).getTime()) /
                (1000 * 60 * 60 * 24 * 30),
            ),
          );
          const avgMonthly =
            Number(user.totalEarnings || 0) / monthsSinceJoining;
          setMonthlyEarnings(Math.round(avgMonthly));
        }
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setIsLoadingStats(false);
      }
    };

    fetchDashboardData();
  }, [user?.id, quests, isTaker, isCreator]);

  // Fetch recent activity from notifications
  useEffect(() => {
    const fetchRecentActivity = async () => {
      if (!user?.id) return;

      try {
        const response = await api.get<{
          success: boolean;
          data: { notifications: any[] };
        }>(API_ENDPOINTS.NOTIFICATIONS.LIST + "?limit=5");

        const activities: RecentActivityItem[] = response.data.notifications
          .slice(0, 3)
          .map((notif: any) => {
            let icon = "bell";
            let color = "blue";

            if (notif.type === "APPLICATION_ACCEPTED") {
              icon = "check";
              color = "success";
            } else if (notif.type === "APPLICATION_REJECTED") {
              icon = "x";
              color = "red";
            } else if (notif.type === "QUEST_COMPLETED") {
              icon = "check";
              color = "green";
            } else if (notif.type === "NEW_APPLICATION") {
              icon = "trending";
              color = "info";
            } else if (notif.type === "PAYMENT_RECEIVED") {
              icon = "dollar";
              color = "success";
            }

            return {
              id: notif.id,
              type: notif.type,
              title: notif.title,
              message: notif.message,
              timestamp: notif.createdAt,
              icon,
              color,
            };
          });

        setRecentActivity(activities);
      } catch (error) {
        console.error("Failed to fetch recent activity:", error);
        // Set empty array on error
        setRecentActivity([]);
      }
    };

    fetchRecentActivity();
  }, [user?.id]);

  // Get first 3 quests as recommendations (real data from backend)
  const recommendedQuests = quests.slice(0, 3);

  // Calculate earnings data (approximate weekly breakdown)
  const earningsData = [
    {
      name: "Week 1",
      value: Math.round(Number(user?.totalEarnings || 0) * 0.15),
    },
    {
      name: "Week 2",
      value: Math.round(Number(user?.totalEarnings || 0) * 0.22),
    },
    {
      name: "Week 3",
      value: Math.round(Number(user?.totalEarnings || 0) * 0.25),
    },
    {
      name: "Week 4",
      value: Math.round(Number(user?.totalEarnings || 0) * 0.38),
    },
  ];

  // Monthly goal calculation
  const monthlyGoal = 1000;
  const monthlyProgress = monthlyEarnings;
  const monthlyPercentage = Math.min(
    Math.round((monthlyProgress / monthlyGoal) * 100),
    100,
  );

  // Helper to get icon component for activity
  const getActivityIcon = (icon: string) => {
    switch (icon) {
      case "check":
        return CheckCircle;
      case "trending":
        return TrendingUp;
      case "dollar":
        return DollarSign;
      default:
        return MessageCircle;
    }
  };

  // Helper to get color class for activity
  const getActivityColorClass = (color: string) => {
    switch (color) {
      case "success":
      case "green":
        return "bg-success-50 text-success-600";
      case "blue":
      case "info":
        return "bg-blue-50 text-blue-600";
      case "red":
        return "bg-red-50 text-red-600";
      default:
        return "bg-purple-50 text-purple-600";
    }
  };

  // Helper to format timestamp
  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const diffInMs = Date.now() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) return "Today";
    if (diffInDays === 1) return "Yesterday";
    if (diffInDays < 7) return `${diffInDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      {/* Welcome Modal for First-Time Users */}
      <WelcomeModal
        isOpen={showWelcome}
        onClose={() => setShowWelcome(false)}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome back, {user?.fullName}! 👋
            </h1>
            <p className="text-gray-600">
              {isTaker && "Here's your progress overview"}
              {isCreator && "Manage your quests and applications"}
            </p>
          </div>

          <Button
            variant="secondary"
            onClick={() => navigate(ROUTES.AI_CHAT)}
            className="mt-4 md:mt-0"
          >
            <MessageCircle size={20} className="mr-2" />
            Chat with AI
          </Button>
        </div>

        {/* Role-Specific Quick Actions */}
        <Card className="mb-8 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {isTaker && (
              <>
                <Button
                  variant="primary"
                  onClick={() => navigate(ROUTES.BROWSE_QUESTS)}
                  className="flex items-center justify-center gap-2"
                >
                  <Search size={20} />
                  Browse Quests
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => navigate(ROUTES.MY_APPLICATIONS)}
                  className="flex items-center justify-center gap-2"
                >
                  <FileText size={20} />
                  My Applications
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => navigate(ROUTES.AI_CHAT)}
                  className="flex items-center justify-center gap-2"
                >
                  <MessageCircle size={20} />
                  AI Support
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => navigate(ROUTES.MY_PROFILE)}
                  className="flex items-center justify-center gap-2"
                >
                  <Users size={20} />
                  My Profile
                </Button>
              </>
            )}

            {isCreator && (
              <>
                <Button
                  variant="primary"
                  onClick={() => navigate(ROUTES.CREATE_QUEST)}
                  className="flex items-center justify-center gap-2"
                >
                  <PlusCircle size={20} />
                  Create New Quest
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => navigate(ROUTES.MY_QUESTS)}
                  className="flex items-center justify-center gap-2"
                >
                  <FileText size={20} />
                  My Quests
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => navigate(ROUTES.APPLICATIONS)}
                  className="flex items-center justify-center gap-2"
                >
                  <Users size={20} />
                  Applications
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => navigate(ROUTES.MY_PROFILE)}
                  className="flex items-center justify-center gap-2"
                >
                  <Users size={20} />
                  My Profile
                </Button>
              </>
            )}
          </div>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {isTaker && (
            <>
              <StatsCard
                title="Total Earnings"
                value={`$${Number(user?.totalEarnings || 0).toFixed(2)}`}
                icon={DollarSign}
                color="success"
                trend={{ value: 15, isPositive: true }}
              />
              <StatsCard
                title="Quests Completed"
                value={user?.completedQuests || 0}
                icon={CheckCircle}
                color="primary"
                trend={{ value: 8, isPositive: true }}
              />
              <StatsCard
                title="In Progress"
                value={isLoadingStats ? "..." : inProgressCount}
                icon={TrendingUp}
                color="info"
              />
              <StatsCard
                title="Your Rating"
                value={`⭐ ${Number(user?.rating || 0).toFixed(1)}`}
                icon={Star}
                color="warning"
              />
            </>
          )}

          {isCreator && (
            <>
              <StatsCard
                title="Total Earnings"
                value={`$${Number(user?.totalEarnings || 0).toFixed(2)}`}
                icon={DollarSign}
                color="info"
              />
              <StatsCard
                title="Quests Posted"
                value={user?.questsPosted || 0}
                icon={PlusCircle}
                color="primary"
              />
              <StatsCard
                title="Active Quests"
                value={isLoadingStats ? "..." : activeQuestsCount}
                icon={TrendingUp}
                color="success"
              />
              <StatsCard
                title="Your Rating"
                value={`⭐ ${Number(user?.rating || 0).toFixed(1)}`}
                icon={Star}
                color="warning"
              />
            </>
          )}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <ProgressChart
            type="line"
            data={earningsData}
            title="Earnings Over Time"
            dataKey="value"
            nameKey="name"
          />
          <ProgressChart
            type="pie"
            data={categoryData}
            title="Quests by Category"
            dataKey="value"
            nameKey="name"
          />
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card padding="medium">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Recent Activity
            </h2>
            {recentActivity.length > 0 ? (
              <div className="space-y-3">
                {recentActivity.map((activity) => {
                  const IconComponent = getActivityIcon(activity.icon);
                  const colorClass = getActivityColorClass(activity.color);
                  return (
                    <div
                      key={activity.id}
                      className={`flex items-start gap-3 p-3 rounded-lg ${colorClass.split(" ")[0]}`}
                    >
                      <IconComponent
                        size={20}
                        className={`${colorClass.split(" ")[1]} mt-0.5`}
                      />
                      <div>
                        <p className="font-medium text-gray-900">
                          {activity.title}
                        </p>
                        <p className="text-sm text-gray-600">
                          {activity.message} •{" "}
                          {formatTimestamp(activity.timestamp)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p>No recent activity</p>
                <p className="text-sm mt-2">
                  {isTaker
                    ? "Start applying to quests to see activity here"
                    : "Create quests to see activity here"}
                </p>
              </div>
            )}
          </Card>

          <Card padding="medium">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Quick Stats
            </h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600">
                    Profile Completeness
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    {profileCompleteness}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full"
                    style={{ width: `${profileCompleteness}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600">Success Rate</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {successRate}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-success-600 h-2 rounded-full"
                    style={{ width: `${successRate}%` }}
                  />
                </div>
              </div>

              <div className="pt-4 border-t">
                <p className="text-sm text-gray-600 mb-2">Monthly Goal</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${monthlyProgress} / ${monthlyGoal}
                </p>
                <p className="text-sm text-success-600 mt-1">
                  {monthlyPercentage >= 100
                    ? "Goal achieved! 🎉"
                    : `You're ${monthlyPercentage}% there! Keep going! 🎉`}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Recommended Quests */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Recommended for You
            </h2>
            <Button
              variant="ghost"
              onClick={() => navigate(ROUTES.BROWSE_QUESTS)}
            >
              See All
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendedQuests.map((quest) => (
              <QuestCard key={quest.id} quest={quest} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
