/**
 * Quest Detail Page
 * Detailed view of a single quest with application form
 */

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  DollarSign,
  User,
  Star,
  Clock,
  CheckCircle,
  Bookmark,
} from "lucide-react";
import Card from "@/components/common/Card";
import Badge from "@/components/common/Badge";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import Textarea from "@/components/common/Textarea";
import Modal from "@/components/common/Modal";
import QuestCard from "@/components/features/QuestCard";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { useQuests } from "@/context/QuestContext";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/utils/api";
import {
  formatCurrency,
  formatDate,
  formatDeadline,
  formatRating,
} from "@/utils/helpers";
import {
  CATEGORY_COLORS,
  DIFFICULTY_COLORS,
  API_ENDPOINTS,
} from "@/utils/constants";

const QuestDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    getQuestById,
    selectedQuest,
    applyToQuest,
    saveQuest,
    markQuestComplete,
    approveQuestCompletion,
    isLoading,
  } = useQuests();

  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");
  const [estimatedTimeline, setEstimatedTimeline] = useState("");
  const [isApplying, setIsApplying] = useState(false);
  const [isCompletingQuest, setIsCompletingQuest] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  useEffect(() => {
    if (id) {
      getQuestById(id);
    }
  }, [id]);

  if (isLoading || !selectedQuest) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner size="large" message="Loading quest details..." />
      </div>
    );
  }

  const quest = selectedQuest;

  const handleApply = async () => {
    if (!coverLetter.trim()) {
      alert("Please provide a cover letter");
      return;
    }
    if (!estimatedTimeline.trim()) {
      alert("Please provide an estimated timeline");
      return;
    }

    setIsApplying(true);
    try {
      await applyToQuest(quest.id, coverLetter, estimatedTimeline);
      setShowApplicationModal(false);
      setCoverLetter("");
      setEstimatedTimeline("");
      alert(
        "Application submitted successfully! The quest creator will review it soon.",
      );
    } catch (error) {
      alert("Failed to submit application. Please try again.");
    } finally {
      setIsApplying(false);
    }
  };

  const handleSave = async () => {
    try {
      await saveQuest(quest.id);
    } catch (error) {
      alert("Failed to save quest. Please try again.");
    }
  };

  const handleMarkComplete = async () => {
    if (
      !confirm(
        "Mark this quest as complete? The creator will review your work.",
      )
    )
      return;

    setIsCompletingQuest(true);
    try {
      await markQuestComplete(quest.id);
      alert("Quest marked as complete! Waiting for creator approval.");
    } catch (error: any) {
      alert(error.message || "Failed to mark quest as complete.");
    } finally {
      setIsCompletingQuest(false);
    }
  };

  const handleApproveCompletion = async () => {
    if (
      !confirm("Approve this quest completion? This will finalize the quest.")
    )
      return;

    setIsCompletingQuest(true);
    try {
      await approveQuestCompletion(quest.id);
      alert("Quest completion approved! You can now leave a review.");
      setShowReviewModal(true);
    } catch (error: any) {
      alert(error.message || "Failed to approve completion.");
    } finally {
      setIsCompletingQuest(false);
    }
  };

  const handleSubmitReview = async () => {
    if (!reviewRating) {
      alert("Please select a rating");
      return;
    }

    setIsApplying(true); // Reuse loading state
    try {
      // Determine who to review based on user role
      let revieweeId: string;

      if (isCreator) {
        // Creator reviews the Taker - find accepted applicant
        const acceptedApp = quest.applications?.find(
          (app) => app.status === "accepted",
        );
        if (!acceptedApp) {
          alert("Cannot find accepted applicant to review");
          return;
        }
        revieweeId = acceptedApp.applicantId;
      } else {
        // Taker reviews the Creator
        revieweeId = quest.creatorId;
      }

      // Call review API
      await api.post(API_ENDPOINTS.REVIEWS.CREATE, {
        questId: quest.id,
        revieweeId,
        rating: reviewRating,
        comment: reviewComment.trim() || undefined,
      });

      alert("✅ Review submitted successfully! Thank you for your feedback.");
      setShowReviewModal(false);
      setReviewRating(5);
      setReviewComment("");
    } catch (error: any) {
      console.error("Submit review error:", error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to submit review";
      alert(`❌ ${errorMessage}`);
    } finally {
      setIsApplying(false);
    }
  };

  // Determine user's role in this quest
  const isCreator = user?.id === quest.creatorId;
  const isTaker = !isCreator;
  const hasApplied = quest.applications?.some(
    (app) => app.applicantId === user?.id,
  );
  const hasAcceptedApplication = quest.applications?.some(
    (app) => app.applicantId === user?.id && app.status === "accepted",
  );
  const isQuestCompleted = quest.status === "completed";

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Quests
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card padding="large">
              {/* Header */}
              <div className="mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex gap-2">
                    <Badge className={CATEGORY_COLORS[quest.category]}>
                      {quest.category}
                    </Badge>
                    <Badge className={DIFFICULTY_COLORS[quest.difficulty]}>
                      {quest.difficulty}
                    </Badge>
                  </div>

                  {quest.isSaved && (
                    <Badge variant="success" size="small">
                      <Bookmark size={14} className="mr-1" />
                      Saved
                    </Badge>
                  )}
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {quest.title}
                </h1>

                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    Posted {formatDate(quest.postedDate)}
                  </div>
                  <div className="flex items-center gap-1">
                    <User size={16} />
                    {quest.applicants} applicants
                  </div>
                </div>
              </div>

              {/* Creator Info */}
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold text-lg">
                  {quest.creatorName.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">
                    {quest.creatorName}
                  </p>
                  <div className="flex items-center gap-1 text-sm text-yellow-600">
                    <Star size={14} fill="currentColor" />
                    <span>{formatRating(quest.creatorRating)} rating</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-3">
                  Description
                </h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {quest.fullDescription}
                </p>
              </div>

              {/* Requirements */}
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-3">
                  Requirements
                </h2>
                <ul className="space-y-2">
                  {quest.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle
                        size={20}
                        className="text-success-600 flex-shrink-0 mt-0.5"
                      />
                      <span className="text-gray-700">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills Needed */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">
                  Skills Needed
                </h2>
                <div className="flex flex-wrap gap-2">
                  {quest.skillsNeeded.map((skill, index) => (
                    <Badge key={index} variant="primary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>

            {/* Similar Quests */}
            {quest.similarQuests && quest.similarQuests.length > 0 && (
              <div className="mt-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Similar Quests
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {quest.similarQuests.map((similarQuest) => (
                    <QuestCard key={similarQuest.id} quest={similarQuest} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Action Panel */}
          <div className="lg:col-span-1">
            <Card padding="large" className="sticky top-8">
              {/* Payment */}
              <div className="text-center mb-6 p-6 bg-success-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Payment</p>
                <p className="text-4xl font-bold text-success-600">
                  {formatCurrency(quest.payment)}
                </p>
              </div>

              {/* Key Details */}
              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <Calendar
                    size={20}
                    className="text-primary-600 flex-shrink-0 mt-0.5"
                  />
                  <div>
                    <p className="text-sm text-gray-600">Deadline</p>
                    <p className="font-semibold text-gray-900">
                      {formatDeadline(quest.deadline)}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDate(quest.deadline)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    size={20}
                    className="text-primary-600 flex-shrink-0 mt-0.5"
                  />
                  <div>
                    <p className="text-sm text-gray-600">Difficulty</p>
                    <p className="font-semibold text-gray-900">
                      {quest.difficulty}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <User
                    size={20}
                    className="text-primary-600 flex-shrink-0 mt-0.5"
                  />
                  <div>
                    <p className="text-sm text-gray-600">People Needed</p>
                    <p className="font-semibold text-gray-900">
                      {quest.numberOfPeopleNeeded}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                {isQuestCompleted ? (
                  // Quest is completed - show review option
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                    <CheckCircle
                      size={24}
                      className="text-green-600 mx-auto mb-2"
                    />
                    <p className="text-green-700 font-semibold mb-2">
                      Quest Completed!
                    </p>
                    <Button
                      variant="primary"
                      size="medium"
                      fullWidth
                      onClick={() => setShowReviewModal(true)}
                    >
                      <Star size={18} className="mr-2" />
                      Leave a Review
                    </Button>
                  </div>
                ) : isCreator ? (
                  // Creator view - show approve button if quest in progress
                  quest.status === "in_progress" ? (
                    <div className="space-y-3">
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-center">
                        <p className="text-blue-700 text-sm">
                          Quest In Progress
                        </p>
                      </div>
                      <Button
                        variant="primary"
                        size="large"
                        fullWidth
                        onClick={handleApproveCompletion}
                        isLoading={isCompletingQuest}
                      >
                        <CheckCircle size={18} className="mr-2" />
                        Approve Completion
                      </Button>
                    </div>
                  ) : (
                    <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg text-center">
                      <p className="text-gray-600 text-sm">Your Quest</p>
                    </div>
                  )
                ) : isTaker && hasAcceptedApplication ? (
                  // Taker with accepted application - show mark complete button
                  quest.status === "in_progress" ? (
                    <div className="space-y-3">
                      <div className="p-3 bg-success-50 border border-success-200 rounded-lg text-center">
                        <p className="text-success-700 font-semibold text-sm">
                          You're Working on This
                        </p>
                      </div>
                      <Button
                        variant="primary"
                        size="large"
                        fullWidth
                        onClick={handleMarkComplete}
                        isLoading={isCompletingQuest}
                      >
                        <CheckCircle size={18} className="mr-2" />
                        Mark as Complete
                      </Button>
                    </div>
                  ) : (
                    <div className="p-4 bg-success-50 border border-success-200 rounded-lg text-center">
                      <CheckCircle
                        size={24}
                        className="text-success-600 mx-auto mb-2"
                      />
                      <p className="text-success-700 font-semibold">
                        Application Accepted!
                      </p>
                    </div>
                  )
                ) : hasApplied ? (
                  // Applied but not accepted yet
                  <div className="p-4 bg-success-50 border border-success-200 rounded-lg text-center">
                    <CheckCircle
                      size={24}
                      className="text-success-600 mx-auto mb-2"
                    />
                    <p className="text-success-700 font-semibold">
                      Application Submitted
                    </p>
                    <p className="text-sm text-success-600 mt-1">
                      The creator will review your application
                    </p>
                  </div>
                ) : (
                  // Can apply
                  <Button
                    variant="primary"
                    size="large"
                    fullWidth
                    onClick={() => setShowApplicationModal(true)}
                  >
                    Apply for This Quest
                  </Button>
                )}

                {!isCreator && (
                  <Button
                    variant="outline"
                    size="medium"
                    fullWidth
                    onClick={handleSave}
                  >
                    <Bookmark size={18} className="mr-2" />
                    {quest.isSaved ? "Saved" : "Save for Later"}
                  </Button>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Application Modal */}
      <Modal
        isOpen={showApplicationModal}
        onClose={() => setShowApplicationModal(false)}
        title="Apply to Quest"
        size="medium"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Tell the quest creator why you're a great fit for this task and how
            you plan to complete it.
          </p>

          {/* AI Suggestion Box */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex gap-2 items-start">
              <span className="text-xl">🤖</span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900 mb-1">
                  AI Tip: Better Applications = Better Chances
                </p>
                <ul className="text-xs text-gray-700 space-y-1">
                  <li>✓ Mention relevant skills you have</li>
                  <li>✓ Show your experience with similar tasks</li>
                  <li>✓ Explain your approach clearly</li>
                  <li>✓ Be professional but friendly</li>
                </ul>
              </div>
            </div>
          </div>

          <Textarea
            label="Cover Letter"
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
            placeholder="Explain your relevant experience and how you'll approach this quest..."
            rows={6}
            maxLength={1000}
            showCharCount
            required
          />

          <Input
            label="Estimated Timeline"
            value={estimatedTimeline}
            onChange={(e) => setEstimatedTimeline(e.target.value)}
            placeholder="e.g., 3-5 days, 1 week, 2 weeks"
            required
          />

          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              fullWidth
              onClick={() => setShowApplicationModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={handleApply}
              isLoading={isApplying}
              disabled={!coverLetter.trim() || !estimatedTimeline.trim()}
            >
              Submit Application
            </Button>
          </div>
        </div>
      </Modal>

      {/* Review Modal */}
      <Modal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        title="Leave a Review"
        size="medium"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            How was your experience? Your feedback helps build trust in the
            community.
          </p>

          {/* Star Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rating
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setReviewRating(star)}
                  className="focus:outline-none transition-transform hover:scale-110"
                >
                  <Star
                    size={32}
                    className={
                      star <= reviewRating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }
                  />
                </button>
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-1">
              {reviewRating} out of 5 stars
            </p>
          </div>

          {/* Review Comment */}
          <Textarea
            label="Review Comment (Optional)"
            value={reviewComment}
            onChange={(e) => setReviewComment(e.target.value)}
            placeholder="Share your experience working on this quest..."
            rows={4}
            maxLength={500}
            showCharCount
          />

          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              fullWidth
              onClick={() => setShowReviewModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={handleSubmitReview}
              isLoading={isApplying}
              disabled={!reviewRating}
            >
              Submit Review
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default QuestDetail;
