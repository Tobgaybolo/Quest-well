/**
 * Welcome Modal Component
 * Shown to first-time users after signup/login
 */

import React, { useState } from "react";
import { X, CheckCircle, Zap, Users, Brain } from "lucide-react";
import Button from "@/components/common/Button";
import Modal from "@/components/common/Modal";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/utils/constants";

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WelcomeModal: React.FC<WelcomeModalProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);

  const isTaker = user?.role === "TAKER";

  const steps = [
    {
      id: 1,
      title: "Welcome to QuestWell! 🎉",
      subtitle: "The AI-powered marketplace for quick micro-tasks",
      description: isTaker
        ? "Connect with opportunities that match your skills"
        : "Post quick tasks and find perfect freelancers",
      icon: <Zap size={48} className="text-purple-600" />,
      features: [
        {
          icon: <Brain size={24} />,
          title: "AI-Powered Matching",
          description: "Get recommendations tailored to your skills",
        },
        {
          icon: <Zap size={24} />,
          title: "Quick & Easy",
          description: "Post or apply in seconds, not hours",
        },
        {
          icon: <Users size={24} />,
          title: "Safe & Secure",
          description: "Escrow payments protect both parties",
        },
      ],
    },
    {
      id: 2,
      title: isTaker ? "How to Get Started" : "Create Your First Quest",
      subtitle: isTaker
        ? "3 simple steps to find your first quest"
        : "3 steps to find talented workers",
      description: "",
      steps: isTaker
        ? [
            {
              number: 1,
              title: "Complete Your Profile",
              description:
                "Add a profile picture and mention your skills to increase your chances",
            },
            {
              number: 2,
              title: "Browse Quests",
              description:
                "Check out available quests or let AI recommend ones for you",
            },
            {
              number: 3,
              title: "Apply & Start Earning",
              description:
                "Submit applications and get started on your first quest",
            },
          ]
        : [
            {
              number: 1,
              title: "Describe Your Task",
              description:
                "Be clear about what you need done and your timeline",
            },
            {
              number: 2,
              title: "Set Your Budget",
              description: "Let AI suggest pricing based on task complexity",
            },
            {
              number: 3,
              title: "Find Freelancers",
              description:
                "Review applications from qualified workers and select the best",
            },
          ],
    },
    {
      id: 3,
      title: "Meet Your AI Assistant 🤖",
      subtitle: "Your personal guide on QuestWell",
      description: "Available 24/7 to help with any questions",
      features: [
        {
          icon: <Zap size={24} />,
          title: "Quest Optimization",
          description: isTaker
            ? "Tips to write better applications"
            : "Help writing better quest descriptions",
        },
        {
          icon: <Brain size={24} />,
          title: "Smart Recommendations",
          description: isTaker
            ? "Find quests matching your skills"
            : "Match freelancers to your needs",
        },
        {
          icon: <Users size={24} />,
          title: "24/7 Support",
          description: "Get answers to any questions about the platform",
        },
      ],
    },
  ];

  const currentStepData = steps[currentStep - 1];

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinish = () => {
    localStorage.setItem("firstLoginDone", "true");
    onClose();
    // Navigate to next logical step
    if (isTaker) {
      navigate(ROUTES.BROWSE_QUESTS);
    } else {
      navigate(ROUTES.CREATE_QUEST);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="large">
      <div className="relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X size={24} className="text-gray-500" />
        </button>

        {/* Content */}
        <div className="pt-8 pb-8 px-8">
          {/* Step Indicator */}
          <div className="flex gap-2 mb-8 justify-center">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`h-2 w-8 rounded-full transition-all ${
                  step.id === currentStep
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 w-12"
                    : step.id < currentStep
                      ? "bg-purple-600"
                      : "bg-gray-300"
                }`}
              />
            ))}
          </div>

          {/* Step 1: Welcome */}
          {currentStep === 1 && (
            <div className="text-center">
              <div className="flex justify-center mb-6">
                {currentStepData.icon}
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                {currentStepData.title}
              </h2>
              <p className="text-xl text-gray-600 mb-2">
                {currentStepData.subtitle}
              </p>
              <p className="text-gray-600 mb-12">
                {currentStepData.description}
              </p>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {currentStepData.features?.map((feature, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100"
                  >
                    <div className="text-purple-600 mb-4 flex justify-center">
                      {feature.icon}
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Getting Started */}
          {currentStep === 2 && (
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                {currentStepData.title}
              </h2>
              <p className="text-xl text-gray-600 mb-12">
                {currentStepData.subtitle}
              </p>

              {/* Steps */}
              <div className="space-y-4 mb-8">
                {currentStepData.steps?.map((step) => (
                  <div
                    key={step.number}
                    className="flex gap-4 p-4 rounded-xl bg-gray-50 border border-gray-200 hover:border-purple-300 hover:bg-purple-50/50 transition-all"
                  >
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-600">
                        <span className="text-white font-bold">
                          {step.number}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="font-bold text-gray-900 mb-1">
                        {step.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: AI Assistant */}
          {currentStep === 3 && (
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                {currentStepData.title}
              </h2>
              <p className="text-xl text-gray-600 mb-12">
                {currentStepData.subtitle}
              </p>

              {/* Features */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {currentStepData.features?.map((feature, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100"
                  >
                    <div className="text-blue-600 mb-4 flex justify-center">
                      {feature.icon}
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-gray-600 mb-8">
                You can access AI Chat anytime from the top navigation. Just
                click "💬 Chat with AI"
              </p>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 justify-center mt-12">
            {currentStep > 1 && (
              <Button variant="secondary" onClick={handlePrevious}>
                ← Previous
              </Button>
            )}

            {currentStep < steps.length && (
              <Button variant="primary" onClick={handleNext}>
                Next →
              </Button>
            )}

            {currentStep === steps.length && (
              <Button
                variant="primary"
                onClick={handleFinish}
                className="flex items-center gap-2"
              >
                <CheckCircle size={20} />
                Get Started
              </Button>
            )}
          </div>

          {/* Skip Option */}
          <button
            onClick={onClose}
            className="block mx-auto mt-6 text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
          >
            Skip for now
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default WelcomeModal;
