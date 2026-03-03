/**
 * Settings Page
 * User account and notification settings
 */

import React, { useState } from "react";
import { Save } from "lucide-react";
import Card from "@/components/common/Card";
import Input from "@/components/common/Input";
import Button from "@/components/common/Button";
import { useAuth } from "@/context/AuthContext";

const Settings: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState<
    "account" | "notifications" | "privacy"
  >("account");

  const [accountData, setAccountData] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    newQuestAlerts: true,
    applicationUpdates: true,
    paymentNotifications: true,
    aiChatReminders: false,
  });

  const handleSaveAccount = () => {
    updateUser(accountData);
    alert("Account settings saved!");
  };

  const handleSaveNotifications = () => {
    alert("Notification settings saved!");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Settings</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <Card padding="none">
              <nav className="flex md:flex-col">
                <button
                  onClick={() => setActiveTab("account")}
                  className={`px-4 py-3 text-left font-medium transition-colors ${
                    activeTab === "account"
                      ? "bg-primary-50 text-primary-600 border-l-4 border-primary-600"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  Account Settings
                </button>
                <button
                  onClick={() => setActiveTab("notifications")}
                  className={`px-4 py-3 text-left font-medium transition-colors ${
                    activeTab === "notifications"
                      ? "bg-primary-50 text-primary-600 border-l-4 border-primary-600"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  Notifications
                </button>
                <button
                  onClick={() => setActiveTab("privacy")}
                  className={`px-4 py-3 text-left font-medium transition-colors ${
                    activeTab === "privacy"
                      ? "bg-primary-50 text-primary-600 border-l-4 border-primary-600"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  Privacy
                </button>
              </nav>
            </Card>
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            {activeTab === "account" && (
              <Card padding="large">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Account Settings
                </h2>

                <div className="space-y-6">
                  <Input
                    label="Full Name"
                    value={accountData.fullName}
                    onChange={(e) =>
                      setAccountData({
                        ...accountData,
                        fullName: e.target.value,
                      })
                    }
                  />

                  <Input
                    label="Email"
                    type="email"
                    value={accountData.email}
                    onChange={(e) =>
                      setAccountData({ ...accountData, email: e.target.value })
                    }
                  />

                  <Input
                    label="Current Password"
                    type="password"
                    placeholder="Enter current password"
                  />

                  <Input
                    label="New Password"
                    type="password"
                    placeholder="Enter new password"
                  />

                  <Button variant="primary" onClick={handleSaveAccount}>
                    <Save size={18} className="mr-2" />
                    Save Changes
                  </Button>

                  <div className="pt-6 border-t">
                    <h3 className="font-semibold text-red-600 mb-2">
                      Danger Zone
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Once you delete your account, there is no going back.
                    </p>
                    <Button variant="danger" size="small">
                      Delete Account
                    </Button>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === "notifications" && (
              <Card padding="large">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Notification Preferences
                </h2>

                <div className="space-y-4">
                  {Object.entries(notifications).map(([key, value]) => (
                    <label
                      key={key}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg cursor-pointer"
                    >
                      <div>
                        <p className="font-medium text-gray-900">
                          {key
                            .replace(/([A-Z])/g, " $1")
                            .replace(/^./, (str) => str.toUpperCase())}
                        </p>
                        <p className="text-sm text-gray-600">
                          Receive notifications about this
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={value}
                        onChange={(e) =>
                          setNotifications({
                            ...notifications,
                            [key]: e.target.checked,
                          })
                        }
                        className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                    </label>
                  ))}
                </div>

                <Button
                  variant="primary"
                  onClick={handleSaveNotifications}
                  className="mt-6"
                >
                  <Save size={18} className="mr-2" />
                  Save Preferences
                </Button>
              </Card>
            )}

            {activeTab === "privacy" && (
              <Card padding="large">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Privacy Settings
                </h2>
                <p className="text-gray-600">Privacy settings coming soon...</p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
