/**
 * Signup Page
 * Role-specific signup form
 */

import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Mail, Lock, User as UserIcon, Briefcase } from "lucide-react";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import Textarea from "@/components/common/Textarea";
import Dropdown from "@/components/common/Dropdown";
import Card from "@/components/common/Card";
import { useAuth } from "@/context/AuthContext";
import { SignupData } from "@/types/user.types";
import {
  validateEmail,
  validatePassword,
  validateFullName,
} from "@/utils/validation";
import { ROUTES, ORGANIZATION_TYPES, WORK_TYPES } from "@/utils/constants";

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { signup } = useAuth();

  const role = location.state?.role || "quest_taker";

  const [formData, setFormData] = useState<Partial<SignupData>>({
    role: role,
    email: "",
    password: "",
    fullName: "",
    occupation: "",
    bio: "",
    organizationName: "",
    organizationType: undefined,
    helpNeeded: "",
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
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Common validations
    const emailValidation = validateEmail(formData.email || "");
    if (!emailValidation.isValid) newErrors.email = emailValidation.error!;

    const passwordValidation = validatePassword(formData.password || "");
    if (!passwordValidation.isValid)
      newErrors.password = passwordValidation.error!;

    const nameValidation = validateFullName(formData.fullName || "");
    if (!nameValidation.isValid) newErrors.fullName = nameValidation.error!;

    // Role-specific validations
    if (role === "quest_taker") {
      if (!formData.bio) newErrors.bio = "Please tell us about yourself";
    } else {
      if (!formData.organizationName)
        newErrors.organizationName = "Organization name is required";
      if (!formData.organizationType)
        newErrors.organizationType = "Please select organization type";
      if (!formData.helpNeeded)
        newErrors.helpNeeded = "Please select type of work needed";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    try {
      await signup(formData as SignupData);
      // Redirect to Dashboard after successful signup
      // Dashboard will show role-specific welcome message and actions
      navigate(ROUTES.DASHBOARD);
    } catch (error) {
      setErrors({ general: "Signup failed. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-pink-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Create Your Account
          </h1>
          <p className="text-lg text-gray-600">
            {role === "quest_taker"
              ? "Start finding quests and earning money"
              : "Start posting quests and finding help"}
          </p>
        </div>

        <Card padding="large">
          <form onSubmit={handleSubmit} className="space-y-6">
            {errors.general && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {errors.general}
              </div>
            )}

            {/* Common Fields */}
            <Input
              label="Full Name"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              error={errors.fullName}
              leftIcon={<UserIcon size={18} className="text-gray-400" />}
              required
            />

            <Input
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              error={errors.email}
              leftIcon={<Mail size={18} className="text-gray-400" />}
              required
            />

            <Input
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="At least 8 characters"
              error={errors.password}
              leftIcon={<Lock size={18} className="text-gray-400" />}
              required
            />

            {/* Quest Taker Fields */}
            {role === "quest_taker" && (
              <>
                <Input
                  label="Current Occupation (Optional)"
                  name="occupation"
                  type="text"
                  value={formData.occupation}
                  onChange={handleChange}
                  placeholder="e.g., Student, Recent Graduate, Freelancer"
                  leftIcon={<Briefcase size={18} className="text-gray-400" />}
                />

                <Textarea
                  label="Tell us about yourself"
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  placeholder="Share your experience, interests, and what you're looking for..."
                  rows={4}
                  error={errors.bio}
                  maxLength={500}
                  showCharCount
                  required
                />
              </>
            )}

            {/* Quest Creator Fields */}
            {role === "quest_creator" && (
              <>
                <Input
                  label="Organization/Name"
                  name="organizationName"
                  type="text"
                  value={formData.organizationName}
                  onChange={handleChange}
                  placeholder="Your organization or personal name"
                  error={errors.organizationName}
                  required
                />

                <Dropdown
                  label="Organization Type"
                  name="organizationType"
                  value={formData.organizationType}
                  onChange={handleChange}
                  options={ORGANIZATION_TYPES.map((type) => ({
                    value: type,
                    label: type,
                  }))}
                  placeholder="Select organization type"
                  error={errors.organizationType}
                  required
                />

                <Dropdown
                  label="Type of Work Needed"
                  name="helpNeeded"
                  value={formData.helpNeeded}
                  onChange={handleChange}
                  options={WORK_TYPES.map((type) => ({
                    value: type,
                    label: type,
                  }))}
                  placeholder="Select type of work"
                  error={errors.helpNeeded}
                  required
                />
              </>
            )}

            <Button
              type="submit"
              variant="primary"
              size="large"
              fullWidth
              isLoading={isLoading}
            >
              Create My Account
            </Button>

            <div className="flex items-center justify-between text-sm">
              <Link
                to={ROUTES.LOGIN}
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Already have an account? Login
              </Link>
              <Link
                to={ROUTES.SIGNUP_CHOICE}
                className="text-gray-600 hover:text-gray-700"
              >
                Want to switch to{" "}
                {role === "quest_taker" ? "Quest Creator" : "Quest Taker"}?
              </Link>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Signup;
