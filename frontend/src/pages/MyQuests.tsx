/**
 * My Quests Page
 * Shows all quests posted by the Creator
 */

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useQuests } from "@/context/QuestContext";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import { ROUTES } from "@/utils/constants";
import {
  PlusCircle,
  Users,
  DollarSign,
  Calendar,
  Eye,
  Edit,
  Trash2,
  FileText,
} from "lucide-react";
import type { Quest } from "@/types/quest.types";

const MyQuests: React.FC = () => {
  const { user } = useAuth();
  const { quests, deleteQuest } = useQuests();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<
    "all" | "active" | "in_progress" | "completed"
  >("all");
  const [isDeleting, setIsDeleting] = useState(false);

  // Filter quests posted by current user
  const myQuests = quests.filter((quest) => quest.creatorId === user?.id);

  const filteredQuests = myQuests.filter((quest) =>
    filter === "all" ? true : quest.status === filter,
  );

  const getStatusBadge = (status: string) => {
    const statusStyles = {
      active: "bg-green-100 text-green-700",
      in_progress: "bg-blue-100 text-blue-700",
      completed: "bg-gray-100 text-gray-700",
      cancelled: "bg-red-100 text-red-700",
    };

    return (
      <span
        className={`px-3 py-1 rounded-full text-sm font-medium ${statusStyles[status as keyof typeof statusStyles] || "bg-gray-100 text-gray-700"}`}
      >
        {status.replace("_", " ").charAt(0).toUpperCase() +
          status.replace("_", " ").slice(1)}
      </span>
    );
  };

  const handleDeleteQuest = async (questId: string, questTitle: string) => {
    if (
      !confirm(
        `Are you sure you want to delete "${questTitle}"? This action cannot be undone.`,
      )
    ) {
      return;
    }

    setIsDeleting(true);
    try {
      await deleteQuest(questId);
      alert("Quest deleted successfully!");
    } catch (error: any) {
      alert(error.message || "Failed to delete quest. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Quests</h1>
            <p className="text-gray-600">
              Manage your posted quests and track applications
            </p>
          </div>
          <Button
            variant="primary"
            onClick={() => navigate(ROUTES.CREATE_QUEST)}
            className="flex items-center gap-2 mt-4 md:mt-0"
          >
            <PlusCircle size={20} />
            Create New Quest
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Quests</p>
                <p className="text-2xl font-bold text-gray-900">
                  {myQuests.length}
                </p>
              </div>
              <Users className="text-primary-600" size={32} />
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Quests</p>
                <p className="text-2xl font-bold text-green-600">
                  {myQuests.filter((q) => q.status === "active").length}
                </p>
              </div>
              <Eye className="text-green-600" size={32} />
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-blue-600">
                  {myQuests.filter((q) => q.status === "in_progress").length}
                </p>
              </div>
              <Calendar className="text-blue-600" size={32} />
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-gray-600">
                  {myQuests.filter((q) => q.status === "completed").length}
                </p>
              </div>
              <DollarSign className="text-gray-600" size={32} />
            </div>
          </Card>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex gap-2 flex-wrap">
          {["all", "active", "in_progress", "completed"].map((tab) => (
            <Button
              key={tab}
              variant={filter === tab ? "primary" : "secondary"}
              onClick={() => setFilter(tab as typeof filter)}
              className="capitalize"
            >
              {tab.replace("_", " ")}
            </Button>
          ))}
        </div>

        {/* Quests List */}
        {filteredQuests.length === 0 ? (
          <Card className="p-12 text-center">
            <PlusCircle size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No {filter !== "all" && filter.replace("_", " ")} quests yet
            </h3>
            <p className="text-gray-600 mb-6">
              Create your first quest and start receiving applications!
            </p>
            <Button
              variant="primary"
              onClick={() => navigate(ROUTES.CREATE_QUEST)}
            >
              Create Quest
            </Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredQuests.map((quest: Quest) => (
              <Card
                key={quest.id}
                className="p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">
                        {quest.title}
                      </h3>
                      {getStatusBadge(quest.status)}
                    </div>
                    <p className="text-gray-600 mb-3 line-clamp-2">
                      {quest.description}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <DollarSign size={16} />
                        <span className="font-medium">${quest.payment}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users size={16} />
                        <span>{quest.applicants} Applications</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        <span>
                          Posted{" "}
                          {new Date(quest.postedDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="secondary"
                    onClick={() =>
                      navigate(`${ROUTES.QUEST_DETAIL}/${quest.id}`)
                    }
                    className="flex items-center gap-2"
                  >
                    <FileText size={18} />
                    View Details
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() =>
                      navigate(`${ROUTES.EDIT_QUEST.replace(":id", quest.id)}`)
                    }
                    className="flex items-center gap-2"
                  >
                    <Edit size={18} />
                    Edit Quest
                  </Button>
                  {quest.status === "active" && (
                    <Button
                      variant="outline"
                      onClick={() => handleDeleteQuest(quest.id, quest.title)}
                      isLoading={isDeleting}
                      className="flex items-center gap-2 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={18} />
                      Delete
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyQuests;
