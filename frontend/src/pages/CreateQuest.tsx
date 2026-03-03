/**
 * Create Quest Page
 * Multi-step form for quest creators to post new quests
 */

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuests } from "@/context/QuestContext";
import { FileText, DollarSign, Calendar, Users } from "lucide-react";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import Textarea from "@/components/common/Textarea";
import Dropdown from "@/components/common/Dropdown";
import Card from "@/components/common/Card";
import Badge from "@/components/common/Badge";
import { CreateQuestData, QuestCategory } from "@/types/quest.types";
import {
  QUEST_CATEGORIES,
  DIFFICULTY_LEVELS,
  CATEGORY_COLORS,
  API_ENDPOINTS,
  ROUTES,
} from "@/utils/constants";
import {
  validateQuestTitle,
  validateQuestDescription,
  validatePayment,
  validateDeadline,
} from "@/utils/validation";
import { formatCurrency, formatDate, toBackendEnum } from "@/utils/helpers";
import { api } from "@/utils/api";

const CreateQuest: React.FC = () => {
  const navigate = useNavigate();
  const { fetchQuests } = useQuests();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<CreateQuestData>>({
    title: "",
    description: "",
    category: "" as QuestCategory,
    difficulty: undefined,
    payment: undefined,
    deadline: "",
    requirements: [""],
    skillsNeeded: [""],
    numberOfPeopleNeeded: 1,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleArrayChange = (
    field: "requirements" | "skillsNeeded",
    index: number,
    value: string,
  ) => {
    const newArray = [...(formData[field] || [])];
    newArray[index] = value;
    setFormData((prev) => ({ ...prev, [field]: newArray }));
  };

  const addArrayItem = (field: "requirements" | "skillsNeeded") => {
    setFormData((prev) => ({
      ...prev,
      [field]: [...(prev[field] || []), ""],
    }));
  };

  const removeArrayItem = (
    field: "requirements" | "skillsNeeded",
    index: number,
  ) => {
    const newArray = (formData[field] || []).filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, [field]: newArray }));
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      const titleValidation = validateQuestTitle(formData.title || "");
      if (!titleValidation.isValid) newErrors.title = titleValidation.error!;

      if (!formData.category) newErrors.category = "Please select a category";
      if (!formData.difficulty)
        newErrors.difficulty = "Please select difficulty level";
    }

    if (step === 2) {
      const descValidation = validateQuestDescription(
        formData.description || "",
      );
      if (!descValidation.isValid)
        newErrors.description = descValidation.error!;

      const validRequirements = (formData.requirements || []).filter((r) =>
        r.trim(),
      );
      if (validRequirements.length === 0)
        newErrors.requirements = "Add at least one requirement";

      const validSkills = (formData.skillsNeeded || []).filter((s) => s.trim());
      if (validSkills.length === 0)
        newErrors.skillsNeeded = "Add at least one skill";
    }

    if (step === 3) {
      const paymentValidation = validatePayment(formData.payment || 0);
      if (!paymentValidation.isValid)
        newErrors.payment = paymentValidation.error!;

      const deadlineValidation = validateDeadline(formData.deadline || "");
      if (!deadlineValidation.isValid)
        newErrors.deadline = deadlineValidation.error!;

      if (!formData.numberOfPeopleNeeded || formData.numberOfPeopleNeeded < 1) {
        newErrors.numberOfPeopleNeeded = "At least 1 person needed";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = async (isDraft = false) => {
    if (!isDraft && !validateStep(3)) return;

    setIsLoading(true);
    try {
      // Clean up arrays
      const cleanData: CreateQuestData = {
        ...(formData as CreateQuestData),
        requirements: (formData.requirements || []).filter((r) => r.trim()),
        skillsNeeded: (formData.skillsNeeded || []).filter((s) => s.trim()),
        isDraft,
      };

      // Prepare payload for backend - map numberOfPeopleNeeded to positionsAvailable
      const payload = {
        title: cleanData.title,
        description: cleanData.description,
        category: toBackendEnum(cleanData.category), // Frontend: "Data Entry" → Backend: "DATA_ENTRY"
        difficulty: toBackendEnum(cleanData.difficulty), // Frontend: "Beginner" → Backend: "BEGINNER"
        payment: Number(cleanData.payment),
        deadline: new Date(cleanData.deadline).toISOString(),
        requirements: cleanData.requirements,
        skillsNeeded: cleanData.skillsNeeded || [],
        positionsAvailable: cleanData.numberOfPeopleNeeded || 1, // Map field name
      };

      // Call real API
      const response = await api.post<{
        success: boolean;
        message?: string;
        data?: any;
      }>(API_ENDPOINTS.QUESTS.CREATE, payload);

      if (response.success) {
        // Refetch quests to include the newly created quest
        await fetchQuests();
        alert(isDraft ? "Quest saved as draft!" : "Quest posted successfully!");
        navigate(ROUTES.MY_QUESTS);
      } else {
        throw new Error(response.message || "Failed to create quest");
      }
    } catch (error: any) {
      console.error("Create quest error:", error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to create quest. Please try again.";
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* AI Tips Banner */}
        <div className="mb-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg flex gap-4 items-start">
          <div className="text-2xl">💡</div>
          <div className="flex-1">
            <h3 className="font-bold text-gray-900 mb-1">
              Pro Tip: AI Can Help!
            </h3>
            <p className="text-sm text-gray-700 mb-2">
              Use our AI assistant to optimize your quest title, description,
              and pricing for better matches.
            </p>
            <button
              onClick={() => navigate(ROUTES.AI_CHAT)}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Get AI suggestions →
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Create a Quest
          </h1>
          <p className="text-lg text-gray-600">
            Find the perfect person to help with your task
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    step <= currentStep
                      ? "bg-primary-600 border-primary-600 text-white"
                      : "bg-white border-gray-300 text-gray-400"
                  }`}
                >
                  {step}
                </div>
                {step < 3 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      step < currentStep ? "bg-primary-600" : "bg-gray-300"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm">
            <span
              className={
                currentStep >= 1
                  ? "text-primary-600 font-medium"
                  : "text-gray-500"
              }
            >
              Basic Info
            </span>
            <span
              className={
                currentStep >= 2
                  ? "text-primary-600 font-medium"
                  : "text-gray-500"
              }
            >
              Details
            </span>
            <span
              className={
                currentStep >= 3
                  ? "text-primary-600 font-medium"
                  : "text-gray-500"
              }
            >
              Payment & Timeline
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card padding="large">
              {/* Step 1: Basic Info */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                      Basic Information
                    </h2>
                    <p className="text-gray-600 mb-6">
                      Tell us about your quest
                    </p>
                  </div>

                  <Input
                    label="Quest Title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="What do you need help with?"
                    error={errors.title}
                    helperText="Be clear and specific (e.g., 'Design 5 Instagram posts for community event')"
                    leftIcon={<FileText size={18} className="text-gray-400" />}
                    required
                  />

                  <Dropdown
                    label="Category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    options={QUEST_CATEGORIES.map((cat) => ({
                      value: cat,
                      label: cat,
                    }))}
                    placeholder="Select a category"
                    error={errors.category}
                    required
                  />

                  <Dropdown
                    label="Difficulty Level"
                    name="difficulty"
                    value={formData.difficulty}
                    onChange={handleChange}
                    options={DIFFICULTY_LEVELS.map((level) => ({
                      value: level,
                      label: level,
                    }))}
                    placeholder="Select difficulty"
                    error={errors.difficulty}
                    helperText="Consider the skill level needed to complete this task"
                    required
                  />
                </div>
              )}

              {/* Step 2: Details */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                      Quest Details
                    </h2>
                    <p className="text-gray-600 mb-6">
                      Provide clear requirements and expectations
                    </p>
                  </div>

                  <Textarea
                    label="Description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Explain your task clearly..."
                    rows={6}
                    error={errors.description}
                    helperText="Include what you need, why, and any important context"
                    maxLength={2000}
                    showCharCount
                    required
                  />

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Requirements <span className="text-red-500">*</span>
                    </label>
                    {(formData.requirements || [""]).map((req, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <Input
                          value={req}
                          onChange={(e) =>
                            handleArrayChange(
                              "requirements",
                              index,
                              e.target.value,
                            )
                          }
                          placeholder={`Requirement ${index + 1}`}
                        />
                        {index > 0 && (
                          <Button
                            variant="outline"
                            size="medium"
                            onClick={() =>
                              removeArrayItem("requirements", index)
                            }
                          >
                            Remove
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button
                      variant="ghost"
                      size="small"
                      onClick={() => addArrayItem("requirements")}
                    >
                      + Add Requirement
                    </Button>
                    {errors.requirements && (
                      <p className="text-sm text-red-600 mt-1">
                        {errors.requirements}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Skills Needed <span className="text-red-500">*</span>
                    </label>
                    {(formData.skillsNeeded || [""]).map((skill, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <Input
                          value={skill}
                          onChange={(e) =>
                            handleArrayChange(
                              "skillsNeeded",
                              index,
                              e.target.value,
                            )
                          }
                          placeholder={`Skill ${index + 1}`}
                        />
                        {index > 0 && (
                          <Button
                            variant="outline"
                            size="medium"
                            onClick={() =>
                              removeArrayItem("skillsNeeded", index)
                            }
                          >
                            Remove
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button
                      variant="ghost"
                      size="small"
                      onClick={() => addArrayItem("skillsNeeded")}
                    >
                      + Add Skill
                    </Button>
                    {errors.skillsNeeded && (
                      <p className="text-sm text-red-600 mt-1">
                        {errors.skillsNeeded}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Step 3: Payment & Timeline */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                      Payment & Timeline
                    </h2>
                    <p className="text-gray-600 mb-6">
                      Set your budget and deadline
                    </p>
                  </div>

                  <Input
                    label="Payment Amount ($)"
                    name="payment"
                    type="number"
                    value={formData.payment || ""}
                    onChange={handleChange}
                    placeholder="0"
                    error={errors.payment}
                    helperText="How much will you pay for this task?"
                    leftIcon={
                      <DollarSign size={18} className="text-gray-400" />
                    }
                    required
                  />

                  <Input
                    label="Deadline"
                    name="deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={handleChange}
                    error={errors.deadline}
                    helperText="When do you need this completed?"
                    leftIcon={<Calendar size={18} className="text-gray-400" />}
                    required
                  />

                  <Input
                    label="Number of People Needed"
                    name="numberOfPeopleNeeded"
                    type="number"
                    value={formData.numberOfPeopleNeeded}
                    onChange={handleChange}
                    min="1"
                    error={errors.numberOfPeopleNeeded}
                    helperText="How many people do you need for this task?"
                    leftIcon={<Users size={18} className="text-gray-400" />}
                    required
                  />
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t">
                {currentStep > 1 && (
                  <Button variant="outline" onClick={handleBack}>
                    Back
                  </Button>
                )}

                <div className="flex gap-3 ml-auto">
                  <Button
                    variant="outline"
                    onClick={() => handleSubmit(true)}
                    disabled={isLoading}
                  >
                    Save as Draft
                  </Button>

                  {currentStep < 3 ? (
                    <Button variant="primary" onClick={handleNext}>
                      Next
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      onClick={() => handleSubmit(false)}
                      isLoading={isLoading}
                    >
                      Post Quest
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          </div>

          {/* Preview */}
          <div className="lg:col-span-1">
            <Card padding="medium" className="sticky top-8">
              <h3 className="font-bold text-gray-900 mb-4">Preview</h3>

              <div className="space-y-3 text-sm">
                {formData.category && (
                  <Badge
                    className={
                      CATEGORY_COLORS[formData.category as QuestCategory]
                    }
                  >
                    {formData.category}
                  </Badge>
                )}

                {formData.title && (
                  <h4 className="font-semibold text-gray-900">
                    {formData.title}
                  </h4>
                )}

                {formData.payment && (
                  <p className="text-success-600 font-bold text-lg">
                    {formatCurrency(formData.payment)}
                  </p>
                )}

                {formData.deadline && (
                  <p className="text-gray-600">
                    Deadline: {formatDate(formData.deadline)}
                  </p>
                )}

                {formData.description && (
                  <p className="text-gray-600 text-xs line-clamp-3">
                    {formData.description}
                  </p>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateQuest;
