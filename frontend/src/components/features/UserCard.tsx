/**
 * User Card Component
 * Display user profile information in card format
 */

import React from "react";
import { MapPin, Star, Briefcase } from "lucide-react";
import Card from "../common/Card";
import Badge from "../common/Badge";
import { User } from "@/types/user.types";
import { formatRating } from "@/utils/helpers";

interface UserCardProps {
  user: User;
  onClick?: () => void;
}

const UserCard: React.FC<UserCardProps> = ({ user, onClick }) => {
  return (
    <Card hover={!!onClick} onClick={onClick} padding="medium">
      <div className="flex items-start gap-4">
        {/* Profile Picture */}
        <div className="flex-shrink-0">
          {user.profilePicture ? (
            <img
              src={user.profilePicture}
              alt={user.fullName}
              className="w-16 h-16 rounded-full object-cover"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center text-white text-2xl font-bold">
              {user.fullName.charAt(0)}
            </div>
          )}
        </div>

        {/* User Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-lg font-bold text-gray-900 truncate">
                {user.fullName}
              </h3>
              <Badge
                variant={user.role === "quest_taker" ? "primary" : "secondary"}
                size="small"
              >
                {user.role === "quest_taker" ? "Quest Taker" : "Quest Creator"}
              </Badge>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 text-yellow-500">
              <Star size={16} fill="currentColor" />
              <span className="font-semibold">{formatRating(user.rating)}</span>
            </div>
          </div>

          {/* Bio */}
          {user.bio && (
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
              {user.bio}
            </p>
          )}

          {/* Additional Info */}
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            {user.occupation && (
              <div className="flex items-center gap-1">
                <Briefcase size={14} />
                <span>{user.occupation}</span>
              </div>
            )}

            {user.skillLevel && (
              <div className="flex items-center gap-1">
                <Badge variant="gray" size="small">
                  {user.skillLevel}
                </Badge>
              </div>
            )}
          </div>

          {/* Skills */}
          {user.skills && user.skills.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {user.skills.slice(0, 4).map((skill, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-primary-50 text-primary-700 text-xs rounded-full"
                >
                  {skill}
                </span>
              ))}
              {user.skills.length > 4 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                  +{user.skills.length - 4} more
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default UserCard;
