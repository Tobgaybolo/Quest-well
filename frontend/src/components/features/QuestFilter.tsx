/**
 * Quest Filter Component
 * Filters and search for quest browsing
 */

import React from "react";
import { Search, Filter } from "lucide-react";
import Input from "../common/Input";
import Dropdown from "../common/Dropdown";
import {
  QUEST_CATEGORIES,
  DIFFICULTY_LEVELS,
  SORT_OPTIONS,
} from "@/utils/constants";
import { QuestFilters } from "@/types/quest.types";

interface QuestFilterProps {
  filters: QuestFilters;
  onFilterChange: (filters: QuestFilters) => void;
}

const QuestFilter: React.FC<QuestFilterProps> = ({
  filters,
  onFilterChange,
}) => {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, search: e.target.value });
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ ...filters, category: e.target.value as any });
  };

  const handleDifficultyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ ...filters, difficulty: e.target.value as any });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ ...filters, sortBy: e.target.value as any });
  };

  return (
    <div className="bg-white rounded-xl shadow-soft p-6 mb-8">
      <div className="flex items-center gap-2 mb-4">
        <Filter size={20} className="text-primary-600" />
        <h3 className="text-lg font-bold text-gray-900">Filter Quests</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search */}
        <Input
          type="text"
          placeholder="Search quests..."
          value={filters.search || ""}
          onChange={handleSearchChange}
          leftIcon={<Search size={18} className="text-gray-400" />}
        />

        {/* Category */}
        <Dropdown
          placeholder="All Categories"
          value={filters.category === "all" ? "" : filters.category}
          onChange={handleCategoryChange}
          options={[
            { value: "all", label: "All Categories" },
            ...QUEST_CATEGORIES.map((cat) => ({ value: cat, label: cat })),
          ]}
        />

        {/* Difficulty */}
        <Dropdown
          placeholder="All Levels"
          value={filters.difficulty === "all" ? "" : filters.difficulty || ""}
          onChange={handleDifficultyChange}
          options={[
            { value: "all", label: "All Levels" },
            ...DIFFICULTY_LEVELS.map((level) => ({
              value: level,
              label: level,
            })),
          ]}
        />

        {/* Sort */}
        <Dropdown
          placeholder="Sort by"
          value={filters.sortBy || "newest"}
          onChange={handleSortChange}
          options={SORT_OPTIONS.map((opt) => ({
            value: opt.value,
            label: opt.label,
          }))}
        />
      </div>
    </div>
  );
};

export default QuestFilter;
