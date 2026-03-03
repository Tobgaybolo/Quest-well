import prisma from "../config/database";

export const settingsService = {
  /**
   * Get user settings
   */
  async getUserSettings(userId: string) {
    let settings = await prisma.settings.findUnique({
      where: { userId },
    });

    // Create default settings if they don't exist
    if (!settings) {
      settings = await prisma.settings.create({
        data: { userId },
      });
    }

    return settings;
  },

  /**
   * Update user settings
   */
  async updateUserSettings(userId: string, data: any) {
    // Ensure settings exist
    let settings = await prisma.settings.findUnique({
      where: { userId },
    });

    if (!settings) {
      // Create if doesn't exist
      settings = await prisma.settings.create({
        data: { userId },
      });
    }

    // Update settings
    const updatedSettings = await prisma.settings.update({
      where: { userId },
      data: {
        ...(data.emailNotifications !== undefined && {
          emailNotifications: data.emailNotifications,
        }),
        ...(data.questAlerts !== undefined && {
          questAlerts: data.questAlerts,
        }),
        ...(data.applicationUpdates !== undefined && {
          applicationUpdates: data.applicationUpdates,
        }),
        ...(data.paymentNotifications !== undefined && {
          paymentNotifications: data.paymentNotifications,
        }),
        ...(data.aiChatReminders !== undefined && {
          aiChatReminders: data.aiChatReminders,
        }),
        ...(data.weeklyDigest !== undefined && {
          weeklyDigest: data.weeklyDigest,
        }),
        ...(data.language && { language: data.language }),
        ...(data.timezone && { timezone: data.timezone }),
      },
    });

    return updatedSettings;
  },
};
