/**
 * Edit Quest Page
 * Multi-step form for quest creators to edit existing quests
 */

import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FileText, DollarSign } from "lucide-react";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import Textarea from "@/components/common/Textarea";
import Dropdown from "@/components/common/Dropdown";
import Card from "@/components/common/Card";
import { CreateQuestData, QuestCategory } from "@/types/quest.types";
import {
  QUEST_CATEGORIES,
  DIFFICULTY_LEVELS,
  API_ENDPOINTS,
  ROUTES,
} from "@/utils/constants";
import {
  validateQuestTitle,
  validateQuestDescription,
  validatePayment,
  validateDeadline,
} from "@/utils/validation";
import { api } from "@/utils/api";
import { useQuests } from "@/context/QuestContext";

const EditQuest: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { getQuestById } = useQuests();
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
  const [isFetching, setIsFetching] = useState(true);

  // Fetch quest data on mount
  useEffect(() => {
    const fetchQuestData = async () => {
      if (!id) {
        navigate(ROUTES.MY_QUESTS);
        return;
      }

      try {
        setIsFetching(true);
        const quest = await getQuestById(id);

        if (!quest) {
          alert("Quest not found");
          navigate(ROUTES.MY_QUESTS);
          return;
        }

        // Pre-fill form with existing quest data
        setFormData({
          title: quest.title,
          description: quest.description,
          category: quest.category,
          difficulty: quest.difficulty,
          payment: quest.payment,
          deadline: new Date(quest.deadline).toISOString().split("T")[0], // Format for input type="date"
          requirements: quest.requirements?.length ? quest.requirements : [""],
          skillsNeeded: quest.skillsNeeded?.length ? quest.skillsNeeded : [""],
          numberOfPeopleNeeded: quest.numberOfPeopleNeeded || 1,
        });
      } catch (error) {
        console.error("Failed to fetch quest:", error);
        alert("Failed to load quest data");
        navigate(ROUTES.MY_QUESTS);
      } finally {
        setIsFetching(false);
      }
    };

    fetchQuestData();
  }, [id]);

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

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setIsLoading(true);
    try {
      // Clean up arrays
      const cleanData: CreateQuestData = {
        ...(formData as CreateQuestData),
        requirements: (formData.requirements || []).filter((r) => r.trim()),
        skillsNeeded: (formData.skillsNeeded || []).filter((s) => s.trim()),
      };

      // Prepare payload for backend
      const payload = {
        title: cleanData.title,
        description: cleanData.description,
        category: cleanData.category.toUpperCase(),
        difficulty: cleanData.difficulty.toUpperCase(),
        payment: Number(cleanData.payment),
        deadline: new Date(cleanData.deadline).toISOString(),
        requirements: cleanData.requirements,
        skillsNeeded: cleanData.skillsNeeded || [],
        positionsAvailable: cleanData.numberOfPeopleNeeded || 1,
      };

      // Call UPDATE API endpoint
      const response = await api.put<{
        success: boolean;
        message?: string;
        data?: any;
      }>(API_ENDPOINTS.QUESTS.UPDATE.replace(":id", id!), payload);

      if (response.success) {
        alert("Quest updated successfully!");
        navigate(ROUTES.MY_QUESTS);
      } else {
        throw new Error(response.message || "Failed to update quest");
      }
    } catch (error: any) {
      console.error("Update quest error:", error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to update quest. Please try again.";
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <p className="text-gray-600">Loading quest data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Edit Quest</h1>
          <p className="text-gray-600">Update your quest details</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((step) => (
              <React.Fragment key={step}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold
                      ${currentStep >= step ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"}`}
                  >
                    {step}
                  </div>
                  <span
                    className={`mt-2 text-sm ${currentStep >= step ? "text-blue-600 font-medium" : "text-gray-500"}`}
                  >
                    {step === 1 && "Basic Info"}
                    {step === 2 && "Details"}
                    {step === 3 && "Requirements"}
                  </span>
                </div>
                {step < 3 && (
                  <div
                    className={`flex-1 h-1 mx-4 rounded ${currentStep > step ? "bg-blue-600" : "bg-gray-200"}`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Forms */}
        <Card className="p-6">
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <FileText size={24} />
                  Basic Information
                </h2>
              </div>

              <Input
                label="Quest Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Design a Modern Logo"
                error={errors.title}
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Dropdown
                  label="Category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  options={QUEST_CATEGORIES.map((cat) => ({
                    value: cat,
                    label: cat,
                  }))}
                  placeholder="Select Category"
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
                  placeholder="Select Difficulty"
                  error={errors.difficulty}
                  required
                />
              </div>

              <div className="flex justify-end gap-4 pt-6">
                <Button
                  onClick={() => navigate(ROUTES.MY_QUESTS)}
                  variant="outline"
                >
                  Cancel
                </Button>
                <Button onClick={handleNext}>Next Step</Button>
              </div>
            </div>
          )}

          {/* Step 2: Description and Details */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <FileText size={24} />
                  Quest Description
                </h2>
              </div>

              <Textarea
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Provide a detailed description of the quest..."
                rows={8}
                error={errors.description}
                required
              />

              <div className="flex justify-between gap-4 pt-6">
                <Button onClick={handleBack} variant="outline">
                  Back
                </Button>
                <Button onClick={handleNext}>Next Step</Button>
              </div>
            </div>
          )}

          {/* Step 3: Requirements and Payment */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <DollarSign size={24} />
                  Payment & Requirements
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Payment ($)"
                  name="payment"
                  type="number"
                  value={formData.payment?.toString() || ""}
                  onChange={handleChange}
                  placeholder="50"
                  error={errors.payment}
                  required
                />

                <Input
                  label="Deadline"
                  name="deadline"
                  type="date"
                  value={formData.deadline}
                  onChange={handleChange}
                  error={errors.deadline}
                  required
                />
              </div>

              <Input
                label="Number of People Needed"
                name="numberOfPeopleNeeded"
                type="number"
                value={formData.numberOfPeopleNeeded?.toString() || "1"}
                onChange={handleChange}
                min={1}
                error={errors.numberOfPeopleNeeded}
                required
              />

              {/* Requirements */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Requirements
                </label>
                {formData.requirements?.map((req, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <Input
                      value={req}
                      onChange={(e) =>
                        handleArrayChange("requirements", index, e.target.value)
                      }
                      placeholder="e.g., Experience with Adobe Illustrator"
                    />
                    {formData.requirements!.length > 1 && (
                      <Button
                        onClick={() => removeArrayItem("requirements", index)}
                        variant="outline"
                        className="text-red-600"
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  onClick={() => addArrayItem("requirements")}
                  variant="outline"
                  size="small"
                >
                  + Add Requirement
                </Button>
              </div>

              {/* Skills Needed */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Skills Needed
                </label>
                {formData.skillsNeeded?.map((skill, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <Input
                      value={skill}
                      onChange={(e) =>
                        handleArrayChange("skillsNeeded", index, e.target.value)
                      }
                      placeholder="e.g., Graphic Design"
                    />
                    {formData.skillsNeeded!.length > 1 && (
                      <Button
                        onClick={() => removeArrayItem("skillsNeeded", index)}
                        variant="outline"
                        className="text-red-600"
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  onClick={() => addArrayItem("skillsNeeded")}
                  variant="outline"
                  size="small"
                >
                  + Add Skill
                </Button>
              </div>

              <div className="flex justify-between gap-4 pt-6">
                <Button onClick={handleBack} variant="outline">
                  Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  isLoading={isLoading}
                  disabled={isLoading}
                >
                  Update Quest
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default EditQuest;
