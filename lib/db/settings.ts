// Mock database for user settings

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export interface UserSettings {
  username: string;
  email: string;
  notifications?: boolean;
  theme?: string;
  [key: string]: any; // Allow any additional settings
}

// Mock settings data
const mockSettings: UserSettings = {
  username: "johndoe",
  email: "john@example.com",
  notifications: true,
  theme: "light",
};

/**
 * Get user settings from database (Server-side only)
 * Simulates a database query with 200ms delay
 */
export async function getSettings(): Promise<UserSettings> {
  await delay(200);
  return { ...mockSettings };
}

/**
 * Save user settings to database (Server-side only)
 * Returns updated settings after save
 */
export async function saveSettings(
  settings: Partial<UserSettings>
): Promise<UserSettings> {
  await delay(300);
  
  // In real app, this would update database
  // For now, just return merged settings
  const updated = { ...mockSettings, ...settings };
  
  console.log("Settings saved to database:", updated);
  
  return updated;
}

/**
 * Update user settings (Server-side only)
 * Alias for saveSettings to match action name
 */
export async function updateSettings(
  userId: string,
  settings: Partial<UserSettings>
): Promise<UserSettings> {
  console.log(`Updating settings for user ${userId}`);
  return saveSettings(settings);
}
