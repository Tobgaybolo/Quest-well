/**
 * Review Card Component
 * Display review/rating with user info
 */

import React from "react";
import { Star } from "lucide-react";
import Card from "../common/Card";
import { Review } from "@/types/user.types";
import { formatDate } from "@/utils/helpers";

interface ReviewCardProps {
  review: Review;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  return (
    <Card padding="medium" className="mb-4">
      <div className="flex items-start gap-4">
        {/* Reviewer Picture */}
        <div className="flex-shrink-0">
          {review.reviewerPicture ? (
            <img
              src={review.reviewerPicture}
              alt={review.reviewerName}
              className="w-12 h-12 rounded-full object-cover"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold">
              {review.reviewerName.charAt(0)}
            </div>
          )}
        </div>

        {/* Review Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-start justify-between mb-2">
            <div>
              <h4 className="font-semibold text-gray-900">
                {review.reviewerName}
              </h4>
              <p className="text-sm text-gray-500">{formatDate(review.date)}</p>
            </div>

            {/* Rating Stars */}
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, index) => (
                <Star
                  key={index}
                  size={16}
                  className={
                    index < review.rating
                      ? "text-yellow-500 fill-current"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>
          </div>

          {/* Quest Title */}
          <p className="text-sm text-primary-600 font-medium mb-2">
            For: {review.questTitle}
          </p>

          {/* Review Comment */}
          <p className="text-gray-700 text-sm leading-relaxed">
            {review.comment}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default ReviewCard;
