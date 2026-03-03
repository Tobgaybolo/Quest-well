import React, { useState } from "react";
import { Star } from "lucide-react";
import Modal from "@/components/common/Modal";
import Button from "@/components/common/Button";
import Textarea from "@/components/common/Textarea";
import { api } from "@/utils/api";
import { API_ENDPOINTS } from "@/utils/constants";

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  questId: string;
  questTitle: string;
  revieweeId: string;
  revieweeName: string;
}

const ReviewModal: React.FC<ReviewModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  questId,
  questTitle,
  revieweeId,
  revieweeName,
}) => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (rating === 0) {
      setError("Please select a rating");
      return;
    }

    try {
      setIsSubmitting(true);
      setError("");

      await api.post(API_ENDPOINTS.REVIEWS.CREATE, {
        questId,
        revieweeId,
        rating,
        comment: comment.trim() || undefined,
      });

      // Reset form
      setRating(0);
      setComment("");

      onSuccess();
      onClose();
    } catch (error: any) {
      console.error("Failed to submit review:", error);
      setError(
        error.response?.data?.message ||
          "Failed to submit review. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setRating(0);
    setComment("");
    setError("");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Leave a Review">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <p className="text-sm text-gray-600 mb-2">Quest</p>
          <p className="font-medium text-gray-900">{questTitle}</p>
        </div>

        <div>
          <p className="text-sm text-gray-600 mb-2">Reviewing</p>
          <p className="font-medium text-gray-900">{revieweeName}</p>
        </div>

        <div>
          <p className="block text-sm font-medium text-gray-700 mb-3">
            Rating *
          </p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="focus:outline-none transition-transform hover:scale-110"
                aria-label={`Rate ${star} stars`}
              >
                <Star
                  size={32}
                  className={`${
                    star <= (hoveredRating || rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  } transition-colors`}
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="review-comment"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Comment (optional)
          </label>
          <Textarea
            id="review-comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your experience working with this person..."
            rows={4}
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting || rating === 0}>
            {isSubmitting ? "Submitting..." : "Submit Review"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default ReviewModal;
