/**
 * Platform Settings Page
 * Configure platform-wide settings and rules
 */

import React, { useState } from "react";
import { Save } from "lucide-react";
import AdminLayout from "@/admin/components/layout/AdminLayout";

const PlatformSettings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "general" | "quests" | "users" | "payments"
  >("general");

  const [generalSettings, setGeneralSettings] = useState({
    platformName: "QuestWell",
    contactEmail: "contact@questwell.com",
    supportEmail: "support@questwell.com",
  });

  const [questSettings, setQuestSettings] = useState({
    minPayment: 10,
    maxPayment: 10000,
    autoApprovalEnabled: false,
  });

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  return (
    <AdminLayout>
      <div>
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Platform Settings
          </h1>
          <p className="text-gray-600">
            Configure platform-wide settings and rules
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <nav className="flex md:flex-col">
                <button
                  onClick={() => setActiveTab("general")}
                  className={`px-4 py-3 text-left font-medium transition-colors ${
                    activeTab === "general"
                      ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  General Settings
                </button>
                <button
                  onClick={() => setActiveTab("quests")}
                  className={`px-4 py-3 text-left font-medium transition-colors ${
                    activeTab === "quests"
                      ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  Quest Settings
                </button>
                <button
                  onClick={() => setActiveTab("users")}
                  className={`px-4 py-3 text-left font-medium transition-colors ${
                    activeTab === "users"
                      ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  User Settings
                </button>
                <button
                  onClick={() => setActiveTab("payments")}
                  className={`px-4 py-3 text-left font-medium transition-colors ${
                    activeTab === "payments"
                      ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  Payment Settings
                </button>
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              {activeTab === "general" && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    General Settings
                  </h2>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Platform Name
                    </label>
                    <input
                      type="text"
                      value={generalSettings.platformName}
                      onChange={(e) =>
                        setGeneralSettings({
                          ...generalSettings,
                          platformName: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Contact Email
                    </label>
                    <input
                      type="email"
                      value={generalSettings.contactEmail}
                      onChange={(e) =>
                        setGeneralSettings({
                          ...generalSettings,
                          contactEmail: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Support Email
                    </label>
                    <input
                      type="email"
                      value={generalSettings.supportEmail}
                      onChange={(e) =>
                        setGeneralSettings({
                          ...generalSettings,
                          supportEmail: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              )}

              {activeTab === "quests" && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Quest Settings
                  </h2>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Minimum Quest Payment ($)
                    </label>
                    <input
                      type="number"
                      value={questSettings.minPayment}
                      onChange={(e) =>
                        setQuestSettings({
                          ...questSettings,
                          minPayment: Number(e.target.value),
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Maximum Quest Payment ($)
                    </label>
                    <input
                      type="number"
                      value={questSettings.maxPayment}
                      onChange={(e) =>
                        setQuestSettings({
                          ...questSettings,
                          maxPayment: Number(e.target.value),
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="autoApproval"
                      checked={questSettings.autoApprovalEnabled}
                      onChange={(e) =>
                        setQuestSettings({
                          ...questSettings,
                          autoApprovalEnabled: e.target.checked,
                        })
                      }
                      className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label
                      htmlFor="autoApproval"
                      className="text-sm font-medium text-gray-700"
                    >
                      Enable auto-approval for quests
                    </label>
                  </div>
                </div>
              )}

              {activeTab === "users" && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    User Settings
                  </h2>
                  <p className="text-gray-600">
                    User verification and moderation settings coming soon...
                  </p>
                </div>
              )}

              {activeTab === "payments" && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Payment Settings
                  </h2>
                  <p className="text-gray-600">
                    Payment processing and fee settings coming soon...
                  </p>
                </div>
              )}

              <button
                onClick={handleSave}
                className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Save size={18} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default PlatformSettings;
