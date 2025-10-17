"use client";

import { Settings } from "@/components/settings-dialog";
import { Button } from "@/components/ui/button";

interface SettingsDemoProps {
  userSettings: {
    username: string;
    email: string;
    notifications?: boolean;
  };
}

export function SettingsDemo({ userSettings }: SettingsDemoProps) {
  return (
    <div className="border border-gray-200 bg-gray-50 p-16 flex items-center justify-center min-h-[200px] rounded-lg">
      <Settings.Provider
        initialState={userSettings}
        onSave={(data) => {
          console.log("Saved:", data);
        }}
      >
        <Settings.Dialog>
          <Settings.Trigger>
            <Button variant="outline">Open Settings</Button>
          </Settings.Trigger>
          <Settings.Content>
            <Settings.Header
              title="Settings"
              description="Manage your account preferences"
            />
            <Settings.Body>
              <Settings.TextField
                label="Username"
                name="username"
                placeholder="Enter username"
              />
              <Settings.TextField
                label="Email"
                name="email"
                type="email"
                placeholder="Enter email"
              />
            </Settings.Body>
            <Settings.Footer>
              <Settings.ResetButton />
              <Settings.SaveButton />
            </Settings.Footer>
          </Settings.Content>
        </Settings.Dialog>
      </Settings.Provider>
    </div>
  );
}
