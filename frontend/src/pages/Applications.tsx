/**
 * Applications Page (Creator View)
 * Shows all applications received for Creator's quests
 */

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useQuests } from "@/context/QuestContext";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import ReviewModal from "@/components/features/ReviewModal";
import { ROUTES, API_ENDPOINTS } from "@/utils/constants";
import { api } from "@/utils/api";
import {
  Clock,
  CheckCircle,
  XCircle,
  FileText,
  User,
  DollarSign,
  Calendar,
  Star,
} from "lucide-react";

interface ApplicationWithQuest {
  id: string;
  questId: string;
  questTitle: string;
  questStatus: string;
  applicantId: string;
  applicantName: string;
  applicantRating: number;
  status: "pending" | "accepted" | "rejected";
  appliedAt: Date;
  message: string;
  payment: number;
  hasReviewedTaker?: boolean;
}

const Applications: React.FC = () => {
  const { user } = useAuth();
  const { quests } = useQuests();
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
    takerId: string;
    takerName: string;
  }>({
    isOpen: false,
    questId: "",
    questTitle: "",
    takerId: "",
    takerName: "",
  });

  // Filter quests posted by current user
  const myQuests = quests.filter((quest) => quest.creatorId === user?.id);

  const fetchApplications = async () => {
    console.log("=== APPLICATIONS DEBUG ===");
    console.log("1. All quests from context:", quests);
    console.log("2. Creator user ID:", user?.id);
    console.log("3. Filtered myQuests:", myQuests);
    console.log("4. myQuests count:", myQuests.length);

    if (!myQuests.length) {
      console.log("❌ No quests found for creator, stopping fetch");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      // Get user's reviews to check who they've already reviewed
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

      // Fetch applications for each of creator's quests
      console.log("5. Fetching applications for each quest...");
      const applicationPromises = myQuests.map((quest) => {
        console.log(
          `   → Fetching for quest ID: ${quest.id}, Title: "${quest.title}"`,
        );
        return api
          .get(API_ENDPOINTS.QUESTS.APPLICATIONS.replace(":id", quest.id))
          .then((response: any) => {
            console.log(`6. API Response for quest ${quest.id}:`, response);
            console.log(
              `   Full response structure:`,
              JSON.stringify(response, null, 2),
            );
            console.log(`   response.data:`, response.data);
            console.log(
              `   response.data.applications:`,
              response.data?.applications,
            );

            // Map applications to include quest details
            const parsedApps = response.data.applications.map((app: any) => ({
              id: app.id,
              questId: quest.id,
              questTitle: quest.title,
              questStatus: quest.status,
              applicantId: app.user.id,
              applicantName: app.user.name,
              applicantRating: app.user.rating || 0,
              status: app.status.toLowerCase(),
              appliedAt: new Date(app.appliedAt),
              message: app.coverLetter || "",
              payment: quest.payment,
              hasReviewedTaker: userReviewsMap[quest.id] || false,
            }));

            console.log(
              `7. Parsed applications for quest ${quest.id}:`,
              parsedApps,
            );
            return parsedApps;
          })
          .catch((error) => {
            console.log(
              `❌ Error fetching applications for quest ${quest.id}:`,
              error,
            );
            return [];
          });
      });

      const allApplications = await Promise.all(applicationPromises);
      console.log("8. All applications (before flattening):", allApplications);

      // Flatten the array of arrays into a single array
      const flatApplications = allApplications.flat();
      console.log("9. Final flattened applications:", flatApplications);
      console.log("10. Total application count:", flatApplications.length);

      setApplications(flatApplications);
    } catch (error) {
      console.error("Failed to fetch applications:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [myQuests.length]);

  const handleReviewSuccess = () => {
    // Refresh applications to update review status
    fetchApplications();
  };

  const filteredApplications = applications.filter((app) =>
    filter === "all" ? true : app.status === filter,
  );

  const handleAccept = async (applicationId: string) => {
    try {
      await api.put(
        API_ENDPOINTS.QUESTS.UPDATE_APPLICATION.replace(":id", applicationId),
        { status: "ACCEPTED" },
      );

      setApplications(
        applications.map((app) =>
          app.id === applicationId
            ? { ...app, status: "accepted" as const }
            : app,
        ),
      );
      alert("Application accepted! The applicant has been notified.");
    } catch (error: any) {
      alert(
        error.response?.data?.message ||
          "Failed to accept application. Please try again.",
      );
    }
  };

  const handleReject = async (applicationId: string) => {
    try {
      await api.put(
        API_ENDPOINTS.QUESTS.UPDATE_APPLICATION.replace(":id", applicationId),
        { status: "REJECTED" },
      );

      setApplications(
        applications.map((app) =>
          app.id === applicationId
            ? { ...app, status: "rejected" as const }
            : app,
        ),
      );
      alert("Application rejected. The applicant has been notified.");
    } catch (error: any) {
      alert(
        error.response?.data?.message ||
          "Failed to reject application. Please try again.",
      );
    }
  };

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
            <p className="text-gray-600">Loading applications...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {" "}
        {/* Review Modal */}
        <ReviewModal
          isOpen={reviewModal.isOpen}
          onClose={() =>
            setReviewModal({
              isOpen: false,
              questId: "",
              questTitle: "",
              takerId: "",
              takerName: "",
            })
          }
          onSuccess={handleReviewSuccess}
          questId={reviewModal.questId}
          questTitle={reviewModal.questTitle}
          revieweeId={reviewModal.takerId}
          revieweeName={reviewModal.takerName}
        />
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Received Applications
          </h1>
          <p className="text-gray-600">
            Review and manage applications for your posted quests
          </p>
        </div>
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="p-4">
            <p className="text-sm text-gray-600">Total Applications</p>
            <p className="text-2xl font-bold text-gray-900">
              {applications.length}
            </p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600">Pending</p>
            <p className="text-2xl font-bold text-yellow-600">
              {applications.filter((a) => a.status === "pending").length}
            </p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600">Accepted</p>
            <p className="text-2xl font-bold text-green-600">
              {applications.filter((a) => a.status === "accepted").length}
            </p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600">Rejected</p>
            <p className="text-2xl font-bold text-red-600">
              {applications.filter((a) => a.status === "rejected").length}
            </p>
          </Card>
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
              Create quests to start receiving applications from talented
              takers!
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
            {filteredApplications.map((application) => (
              <Card
                key={application.id}
                className="p-6 hover:shadow-lg transition-shadow"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3 flex-1">
                    {getStatusIcon(application.status)}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {application.questTitle}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <DollarSign size={16} />
                        <span className="font-medium">
                          ${application.payment}
                        </span>
                      </div>
                    </div>
                  </div>
                  {getStatusBadge(application.status)}
                </div>

                {/* Applicant Info */}
                <div className="bg-blue-50 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <User size={20} className="text-blue-600" />
                      <span className="font-semibold text-gray-900">
                        {application.applicantName}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="font-medium text-gray-900">
                        {application.applicantRating}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar size={16} />
                    <span>
                      Applied{" "}
                      {new Date(application.appliedAt).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        },
                      )}
                    </span>
                  </div>
                </div>

                {/* Application Message */}
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <p className="text-sm text-gray-700 font-medium mb-1">
                    Application Message:
                  </p>
                  <p className="text-sm text-gray-600">{application.message}</p>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button
                    variant="secondary"
                    onClick={() =>
                      navigate(`/profile/${application.applicantId}`)
                    }
                    className="flex-1"
                  >
                    View Profile
                  </Button>
                  {application.status === "pending" && (
                    <>
                      <Button
                        variant="primary"
                        onClick={() => handleAccept(application.id)}
                        className="flex-1 flex items-center justify-center gap-2"
                      >
                        <CheckCircle size={18} />
                        Accept
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => handleReject(application.id)}
                        className="flex-1 flex items-center justify-center gap-2 text-red-600 hover:bg-red-50"
                      >
                        <XCircle size={18} />
                        Reject
                      </Button>
                    </>
                  )}
                  {application.status === "accepted" &&
                    application.questStatus === "COMPLETED" &&
                    !application.hasReviewedTaker && (
                      <Button
                        variant="primary"
                        onClick={() =>
                          setReviewModal({
                            isOpen: true,
                            questId: application.questId,
                            questTitle: application.questTitle,
                            takerId: application.applicantId,
                            takerName: application.applicantName,
                          })
                        }
                        className="flex-1 flex items-center justify-center gap-2"
                      >
                        <Star size={18} />
                        Review Taker
                      </Button>
                    )}
                  {application.status === "accepted" &&
                    application.questStatus !== "COMPLETED" && (
                      <Button
                        variant="primary"
                        onClick={() => navigate(ROUTES.AI_CHAT)}
                        className="flex-1"
                      >
                        Contact Applicant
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

export default Applications;
