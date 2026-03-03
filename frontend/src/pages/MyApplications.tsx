/**
 * My Applications Page
 * Shows all quest applications submitted by the Taker
 */

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import ReviewModal from "@/components/features/ReviewModal";
import { ROUTES, API_ENDPOINTS } from "@/utils/constants";
import { api } from "@/utils/api";
import { Clock, CheckCircle, XCircle, FileText, Star } from "lucide-react";
import type { Application } from "@/types/quest.types";

interface ApplicationWithQuest extends Application {
  questTitle: string;
  questStatus?: string;
  creatorId?: string;
  creatorName?: string;
  hasReviewedCreator?: boolean;
}

const MyApplications: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState<ApplicationWithQuest[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<
    "all" | "pending" | "accepted" | "rejected"
  >("all");
  const [reviewModal, setReviewModal] = useState<{
    isOpen: boolean;
    questId: string;
    questTitle: string;
    creatorId: string;
    creatorName: string;
  }>({
    isOpen: false,
    questId: "",
    questTitle: "",
    creatorId: "",
    creatorName: "",
  });

  const fetchApplications = async () => {
    try {
      setLoading(true);

      const response = await api.get<{
        success: boolean;
        data: {
          applications: any[];
        };
      }>(API_ENDPOINTS.APPLICATIONS.MY_APPLICATIONS);

      // Get user's reviews to check if they've already reviewed
      let userReviewsMap: { [questId: string]: boolean } = {};
      try {
        const reviewsResponse = await api.get<{
          success: boolean;
          data: { reviews: any[] };
        }>(API_ENDPOINTS.REVIEWS.USER_REVIEWS.replace(":userId", user!.id));

        // Create map of questId -> hasReviewed
        userReviewsMap = reviewsResponse.data.reviews.reduce(
          (acc, review) => {
            acc[review.quest.id] = true;
            return acc;
          },
          {} as { [questId: string]: boolean },
        );
      } catch (error) {
        console.error("Failed to fetch user reviews:", error);
      }

      // Transform backend data to frontend format
      const transformedApplications: ApplicationWithQuest[] =
        response.data.applications.map((app: any) => ({
          id: app.id,
          questId: app.questId,
          applicantId: app.userId,
          applicantName: user?.fullName || "User",
          applicantRating: user?.rating || 0,
          questTitle: app.quest?.title || "Unknown Quest",
          questStatus: app.quest?.status || "ACTIVE",
          creatorId: app.quest?.creatorId,
          creatorName: app.quest?.creator?.name || "Creator",
          status: app.status.toLowerCase() as
            | "pending"
            | "accepted"
            | "rejected",
          appliedDate: new Date(app.appliedAt).toISOString().split("T")[0],
          coverLetter: app.message || "",
          proposedTimeline: "N/A",
          hasReviewedCreator: userReviewsMap[app.questId] || false,
        }));

      setApplications(transformedApplications);
    } catch (error) {
      console.error("Failed to fetch applications:", error);
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [user]);

  const handleReviewSuccess = () => {
    // Refresh applications to update review status
    fetchApplications();
  };

  const filteredApplications = applications.filter((app) =>
    filter === "all" ? true : app.status === filter,
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock size={20} className="text-yellow-500" />;
      case "accepted":
        return <CheckCircle size={20} className="text-green-500" />;
      case "rejected":
        return <XCircle size={20} className="text-red-500" />;
      default:
        return <FileText size={20} className="text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const statusStyles = {
      pending: "bg-yellow-100 text-yellow-700",
      accepted: "bg-green-100 text-green-700",
      rejected: "bg-red-100 text-red-700",
    };

    return (
      <span
        className={`px-3 py-1 rounded-full text-sm font-medium ${statusStyles[status as keyof typeof statusStyles]}`}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <p className="text-gray-600">Loading your applications...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Review Modal */}
        <ReviewModal
          isOpen={reviewModal.isOpen}
          onClose={() =>
            setReviewModal({
              isOpen: false,
              questId: "",
              questTitle: "",
              creatorId: "",
              creatorName: "",
            })
          }
          onSuccess={handleReviewSuccess}
          questId={reviewModal.questId}
          questTitle={reviewModal.questTitle}
          revieweeId={reviewModal.creatorId}
          revieweeName={reviewModal.creatorName}
        />

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            My Applications
          </h1>
          <p className="text-gray-600">
            Track the status of all your quest applications
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex gap-2 flex-wrap">
          {["all", "pending", "accepted", "rejected"].map((tab) => (
            <Button
              key={tab}
              variant={filter === tab ? "primary" : "secondary"}
              onClick={() => setFilter(tab as typeof filter)}
              className="capitalize"
            >
              {tab}
            </Button>
          ))}
        </div>

        {/* Applications List */}
        {filteredApplications.length === 0 ? (
          <Card className="p-12 text-center">
            <FileText size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No {filter !== "all" && filter} applications yet
            </h3>
            <p className="text-gray-600 mb-6">
              Start browsing quests and submit your first application!
            </p>
            <Button
              variant="primary"
              onClick={() => navigate(ROUTES.BROWSE_QUESTS)}
            >
              Browse Quests
            </Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredApplications.map((application) => (
              <Card
                key={application.id}
                className="p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3 flex-1">
                    {getStatusIcon(application.status)}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {application.questTitle}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        Applied on{" "}
                        {new Date(application.appliedDate).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )}
                      </p>
                    </div>
                  </div>
                  {getStatusBadge(application.status)}
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <p className="text-sm text-gray-700 font-medium mb-1">
                    Your Cover Letter:
                  </p>
                  <p className="text-sm text-gray-600">
                    {application.coverLetter}
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="secondary"
                    onClick={() =>
                      navigate(`${ROUTES.QUEST_DETAIL}/${application.questId}`)
                    }
                    className="flex-1"
                  >
                    View Quest
                  </Button>
                  {application.status === "accepted" &&
                    application.questStatus === "COMPLETED" &&
                    !application.hasReviewedCreator &&
                    application.creatorId && (
                      <Button
                        variant="primary"
                        onClick={() =>
                          setReviewModal({
                            isOpen: true,
                            questId: application.questId,
                            questTitle: application.questTitle,
                            creatorId: application.creatorId!,
                            creatorName: application.creatorName!,
                          })
                        }
                        className="flex-1 flex items-center justify-center gap-2"
                      >
                        <Star size={18} />
                        Review Creator
                      </Button>
                    )}
                  {application.status === "accepted" &&
                    application.questStatus !== "COMPLETED" && (
                      <Button
                        variant="primary"
                        onClick={() => navigate(ROUTES.AI_CHAT)}
                        className="flex-1"
                      >
                        Contact Creator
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

export default MyApplications;
