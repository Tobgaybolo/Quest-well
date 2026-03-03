/**
 * Profile Page
 * User profile with tabs for about, work, and reviews
 */

import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Star, Edit, Briefcase, Calendar } from "lucide-react";
import Card from "@/components/common/Card";
import Badge from "@/components/common/Badge";
import Button from "@/components/common/Button";
import Modal from "@/components/common/Modal";
import Input from "@/components/common/Input";
import Textarea from "@/components/common/Textarea";
import Dropdown from "@/components/common/Dropdown";
import ReviewCard from "@/components/features/ReviewCard";
import { useAuth } from "@/context/AuthContext";
import { formatDate } from "@/utils/helpers";
import { api } from "@/utils/api";
import { API_ENDPOINTS } from "@/utils/constants";

const Profile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user: loggedInUser, updateUser } = useAuth();
  const [profileUser, setProfileUser] = useState<any>(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(false);
  const [activeTab, setActiveTab] = useState<"about" | "work" | "reviews">(
    "about",
  );
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [reviews, setReviews] = useState<any[]>([]);
  const [isLoadingReviews, setIsLoadingReviews] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    occupation: "",
    profilePicture: "",
    skillLevel: "",
    organizationType: "",
  });

  // Fetch profile user if ID provided, otherwise use logged-in user
  useEffect(() => {
    const fetchProfile = async () => {
      if (id) {
        // Viewing another user's profile
        try {
          setIsLoadingProfile(true);
          const response = await api.get<{
            success: boolean;
            data: { user: any };
          }>(API_ENDPOINTS.USERS.PROFILE.replace(":id", id));
          setProfileUser(response.data.user);
        } catch (error) {
          console.error("Failed to fetch user profile:", error);
          setProfileUser(null);
        } finally {
          setIsLoadingProfile(false);
        }
      } else {
        // Viewing own profile
        setProfileUser(loggedInUser);
      }
    };

    fetchProfile();
  }, [id, loggedInUser]);

  // Fetch user reviews
  useEffect(() => {
    const user = profileUser || loggedInUser;
    if (!user?.id) return;

    const fetchReviews = async () => {
      try {
        setIsLoadingReviews(true);
        const response = await api.get<{
          success: boolean;
          data: { reviews: any[] };
        }>(API_ENDPOINTS.REVIEWS.USER_REVIEWS.replace(":userId", user.id));

        setReviews(response.data.reviews || []);
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
        setReviews([]);
      } finally {
        setIsLoadingReviews(false);
      }
    };

    fetchReviews();
  }, [profileUser?.id, loggedInUser?.id]);

  const user = profileUser || loggedInUser;
  const isOwnProfile = !id || id === loggedInUser?.id;

  if (isLoadingProfile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Loading profile...</div>
      </div>
    );
  }

  if (!user) return null;

  const openEditModal = () => {
    // Pre-fill form with existing data
    setFormData({
      name: user.fullName || "",
      bio: user.bio || "",
      occupation: user.occupation || "",
      profilePicture: user.profilePicture || "",
      skillLevel: user.skillLevel || "",
      organizationType: user.organizationType || "",
    });
    setIsEditModalOpen(true);
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async () => {
    try {
      setIsSaving(true);

      // Prepare payload with only non-empty fields
      const payload: any = {};
      if (formData.name && formData.name !== user.fullName)
        payload.name = formData.name;
      if (formData.bio !== user.bio) payload.bio = formData.bio;
      if (formData.profilePicture !== user.profilePicture)
        payload.profilePicture = formData.profilePicture;

      // Add role-specific fields
      if (user.role === "quest_taker") {
        if (formData.occupation !== user.occupation)
          payload.occupation = formData.occupation;
        if (formData.skillLevel !== user.skillLevel)
          payload.skillLevel = formData.skillLevel?.toUpperCase();
      } else if (user.role === "quest_creator") {
        if (formData.organizationType !== user.organizationType) {
          payload.organizationType = formData.organizationType?.toUpperCase();
        }
      }

      // Call API to update profile
      const response = await api.put<{
        success: boolean;
        data: { user: any };
      }>(API_ENDPOINTS.USERS.UPDATE.replace(":id", user.id), payload);

      if (response.success) {
        // Update local user state
        updateUser({
          fullName: formData.name,
          bio: formData.bio,
          occupation: formData.occupation,
          profilePicture: formData.profilePicture,
          skillLevel: formData.skillLevel as any,
          organizationType: formData.organizationType as any,
        });

        alert("Profile updated successfully!");
        setIsEditModalOpen(false);
      }
    } catch (error: any) {
      console.error("Failed to update profile:", error);
      alert(
        error.response?.data?.message ||
          "Failed to update profile. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <Card padding="large" className="mb-8">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Profile Picture */}
            <div className="flex-shrink-0">
              {user.profilePicture ? (
                <img
                  src={user.profilePicture}
                  alt={user.fullName}
                  className="w-32 h-32 rounded-full object-cover border-4 border-primary-600"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-gradient-primary flex items-center justify-center text-white text-5xl font-bold">
                  {user.fullName.charAt(0)}
                </div>
              )}
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex flex-col md:flex-row justify-between items-start mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {user.fullName}
                  </h1>
                  <Badge
                    variant={
                      user.role === "quest_taker" ? "primary" : "secondary"
                    }
                  >
                    {user.role === "quest_taker"
                      ? "Quest Taker"
                      : "Quest Creator"}
                  </Badge>
                </div>

                {isOwnProfile && (
                  <Button
                    variant="secondary"
                    size="medium"
                    onClick={openEditModal}
                  >
                    <Edit size={18} className="mr-2" />
                    Edit Profile
                  </Button>
                )}
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-6 mb-4">
                <div className="flex items-center gap-2">
                  <Star
                    size={18}
                    className="text-yellow-500"
                    fill="currentColor"
                  />
                  <span className="font-semibold">
                    {user.rating.toFixed(1)}
                  </span>
                  <span className="text-gray-600 text-sm">
                    ({reviews.length} reviews)
                  </span>
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar size={18} />
                  <span className="text-sm">
                    Member since {formatDate(user.memberSince)}
                  </span>
                </div>
              </div>

              {/* Additional Info */}
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                {user.occupation && (
                  <div className="flex items-center gap-2">
                    <Briefcase size={16} />
                    <span>{user.occupation}</span>
                  </div>
                )}

                {user.skillLevel && (
                  <Badge variant="gray" size="small">
                    {user.skillLevel}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </Card>

        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex gap-8">
            <button
              onClick={() => setActiveTab("about")}
              className={`pb-4 px-1 border-b-2 font-medium transition-colors ${
                activeTab === "about"
                  ? "border-primary-600 text-primary-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              About
            </button>
            <button
              onClick={() => setActiveTab("work")}
              className={`pb-4 px-1 border-b-2 font-medium transition-colors ${
                activeTab === "work"
                  ? "border-primary-600 text-primary-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {user.role === "quest_taker" ? "Completed Work" : "Posted Quests"}
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`pb-4 px-1 border-b-2 font-medium transition-colors ${
                activeTab === "reviews"
                  ? "border-primary-600 text-primary-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              Reviews ({reviews.length})
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === "about" && (
            <Card padding="large">
              <h2 className="text-xl font-bold text-gray-900 mb-4">About</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {user.bio || "No bio added yet."}
              </p>

              {user.skills && user.skills.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {user.skills.map((skill) => (
                      <Badge key={skill} variant="primary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          )}

          {activeTab === "work" && (
            <Card padding="large">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                {user.role === "quest_taker"
                  ? "Completed Quests"
                  : "Posted Quests"}
              </h2>
              <p className="text-gray-600">
                {user.role === "quest_taker"
                  ? `${user.completedQuests || 0} quests completed`
                  : `${user.questsPosted || 0} quests posted`}
              </p>
            </Card>
          )}

          {activeTab === "reviews" && (
            <div>
              {isLoadingReviews && (
                <Card padding="large">
                  <p className="text-center text-gray-600">
                    Loading reviews...
                  </p>
                </Card>
              )}

              {!isLoadingReviews && reviews.length > 0 && (
                <>
                  {reviews.map((review) => (
                    <ReviewCard
                      key={review.id}
                      review={{
                        id: review.id,
                        reviewerId: review.reviewer.id,
                        reviewerName: review.reviewer.name,
                        reviewerPicture: review.reviewer.profilePicture,
                        rating: review.rating,
                        comment: review.comment || "",
                        date: new Date(review.createdAt)
                          .toISOString()
                          .split("T")[0],
                        questTitle: review.quest.title,
                      }}
                    />
                  ))}
                </>
              )}

              {!isLoadingReviews && reviews.length === 0 && (
                <Card padding="large">
                  <div className="text-center py-8">
                    <Star size={48} className="mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No reviews yet
                    </h3>
                    <p className="text-gray-600">
                      Reviews from completed quests will appear here
                    </p>
                  </div>
                </Card>
              )}
            </div>
          )}
        </div>

        {/* Edit Profile Modal */}
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          title="Edit Profile"
          size="medium"
        >
          <div className="space-y-4">
            {/* Full Name */}
            <Input
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              required
            />

            {/* Bio */}
            <Textarea
              label="Bio"
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              placeholder="Tell us about yourself..."
              rows={4}
            />

            {/* Profile Picture URL */}
            <Input
              label="Profile Picture URL"
              name="profilePicture"
              value={formData.profilePicture}
              onChange={handleInputChange}
              placeholder="https://example.com/photo.jpg"
            />

            {/* Taker-specific fields */}
            {user.role === "quest_taker" && (
              <>
                <Input
                  label="Occupation"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleInputChange}
                  placeholder="e.g., Graphic Designer"
                />

                <Dropdown
                  label="Skill Level"
                  name="skillLevel"
                  value={formData.skillLevel}
                  onChange={handleInputChange}
                  options={[
                    { value: "Beginner", label: "Beginner" },
                    { value: "Intermediate", label: "Intermediate" },
                    { value: "Advanced", label: "Advanced" },
                  ]}
                  placeholder="Select your skill level"
                />
              </>
            )}

            {/* Creator-specific fields */}
            {user.role === "quest_creator" && (
              <Dropdown
                label="Organization Type"
                name="organizationType"
                value={formData.organizationType}
                onChange={handleInputChange}
                options={[
                  { value: "Individual", label: "Individual" },
                  { value: "NGO", label: "NGO" },
                  { value: "Business", label: "Business" },
                ]}
                placeholder="Select organization type"
              />
            )}
          </div>

          {/* Modal Footer */}
          <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => setIsEditModalOpen(false)}
              disabled={isSaving}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleSaveProfile}
              isLoading={isSaving}
              disabled={isSaving}
            >
              Save Changes
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default Profile;
