/**
 * Quest Card Component
 * Displays quest information in card format
 */

import React from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, DollarSign, User } from "lucide-react";
import Card from "../common/Card";
import Badge from "../common/Badge";
import Button from "../common/Button";
import { Quest } from "@/types/quest.types";
import { formatCurrency, formatDeadline, formatRating } from "@/utils/helpers";
import { CATEGORY_COLORS, DIFFICULTY_COLORS } from "@/utils/constants";

interface QuestCardProps {
  quest: Quest;
}

const QuestCard: React.FC<QuestCardProps> = ({ quest }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/quests/${quest.id}`);
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm shadow-gray-200/50 hover:shadow-lg hover:shadow-purple-200/50 hover:scale-[1.02] transition-all duration-300 border border-gray-200 cursor-pointer group h-full flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <Badge variant="primary">{quest.category}</Badge>
        <Badge variant="info" size="small">
          {quest.difficulty}
        </Badge>
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-purple-600 transition-colors">
        {quest.title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow leading-relaxed">
        {quest.description}
      </p>

      {/* Meta Info */}
      <div className="space-y-3 mb-4">
        {/* Payment */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center">
            <DollarSign size={16} className="text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            {formatCurrency(quest.payment)}
          </span>
        </div>

        {/* Deadline */}
        <div className="flex items-center gap-2 text-gray-600 text-sm">
          <Calendar size={16} />
          <span>{formatDeadline(quest.deadline)}</span>
        </div>

        {/* Creator */}
        <div className="flex items-center gap-2 text-gray-600 text-sm">
          <User size={16} />
          <span className="font-medium">{quest.creatorName}</span>
          <span className="text-yellow-500">
            ⭐ {formatRating(quest.creatorRating)}
          </span>
        </div>
      </div>

      {/* Skills */}
      {quest.skillsNeeded && quest.skillsNeeded.length > 0 && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {quest.skillsNeeded.slice(0, 3).map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-purple-50 text-purple-700 text-xs rounded-full border border-purple-200 font-medium"
              >
                {skill}
              </span>
            ))}
            {quest.skillsNeeded.length > 3 && (
              <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full border border-gray-200 font-medium">
                +{quest.skillsNeeded.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Action Button */}
      <Button
        variant="primary"
        size="medium"
        fullWidth
        onClick={handleViewDetails}
        className="mt-auto"
      >
        View Details
      </Button>
    </div>
  );
};

export default QuestCard;
