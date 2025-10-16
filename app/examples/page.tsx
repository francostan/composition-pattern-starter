"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { Composer } from "@/components/composer";
import { ConsoleTips } from "@/components/console-tips";
import { Settings } from "@/components/settings-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { logger } from "@/lib/educational-logger";

export default function ExamplesPage() {
  // Show welcome message when page loads
  useEffect(() => {
    logger.welcomeMessage();
  }, []);

  return (
    <>
      <ConsoleTips />
      <main className="container mx-auto max-w-5xl px-6 py-12">
        <Button asChild variant="ghost" className="mb-8 transition-colors">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Link>
        </Button>

        <div className="mb-12 space-y-4">
          <h1 className="text-5xl font-bold tracking-tight">Live Examples</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            See the composition pattern in action with real, interactive
            components.
          </p>
        </div>

        <Tabs defaultValue="composer" className="w-full space-y-8">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="composer">Message Composer</TabsTrigger>
            <TabsTrigger value="settings">Settings Dialog</TabsTrigger>
          </TabsList>

          <TabsContent value="composer" className="space-y-6">
            <Card className="transition-colors hover:bg-accent/5">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Message Composer</CardTitle>
                    <CardDescription>
                      Full-featured text composer with attachments
                    </CardDescription>
                  </div>
                  <Badge>components/composer/</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Composer.Provider
                  onSubmit={(data) => {
                    console.log(
                      "%c📤 onSubmit Callback",
                      "color: #8b5cf6; font-weight: bold; font-size: 13px",
                    );
                    console.log(
                      "%cThis is where you would send data to your API:",
                      "color: #6b7280",
                    );
                    console.log(data);
                    console.log(
                      '%c💡 In production: await fetch("/api/messages", { method: "POST", body: JSON.stringify(data) })',
                      "color: #f59e0b",
                    );
                  }}
                >
                  <Composer.Frame>
                    <Composer.Header />
                    <Composer.Input placeholder="Type your message here…" />
                    <Composer.Attachments />
                    <Composer.Footer>
                      <Composer.AttachButton />
                      <Composer.SendButton />
                    </Composer.Footer>
                  </Composer.Frame>
                </Composer.Provider>

                <div className="bg-muted/30 p-6 rounded-lg border space-y-3">
                  <h4 className="font-semibold text-base">Features</h4>
                  <ul className="text-sm space-y-2 text-muted-foreground leading-relaxed">
                    <li>— State/actions/meta organization</li>
                    <li>— Cmd/Ctrl+Enter to submit</li>
                    <li>— Character count with warning</li>
                    <li>— File attachments with preview</li>
                    <li>— Optimistic updates</li>
                    <li>— React Compiler optimized (no manual memoization)</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="transition-colors hover:bg-accent/5">
              <CardHeader>
                <CardTitle>How It Works</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/30 p-6 rounded-lg border font-mono text-sm leading-relaxed">
                  <div className="text-muted-foreground">
                    {"// Provider organizes context"}
                  </div>
                  <div>const value = {"{"}</div>
                  <div className="ml-4">
                    state: {"{ input, attachments, isSubmitting }"}
                  </div>
                  <div className="ml-4">
                    actions: {"{ update, submit, addAttachment }"}
                  </div>
                  <div className="ml-4">
                    meta: {"{ inputRef, maxLength, ... }"}
                  </div>
                  <div>{"}"}</div>
                  <br />
                  <div className="text-muted-foreground">
                    {"// Components consume what they need"}
                  </div>
                  <div>{"<Composer.Header />"} → uses state</div>
                  <div>
                    {"<Composer.Input />"} → uses state + actions + meta
                  </div>
                  <div>{"<Composer.SendButton />"} → uses state + actions</div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card className="transition-colors hover:bg-accent/5">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Settings Dialog - Full Configuration</CardTitle>
                    <CardDescription>
                      Complete settings dialog with all fields
                    </CardDescription>
                  </div>
                  <Badge>components/settings-dialog/</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Settings.Provider
                  initialState={{
                    username: "johndoe",
                    email: "john@example.com",
                    notifications: true,
                    darkMode: false,
                  }}
                  onSave={(data) => {
                    console.log(
                      "%c💾 onSave Callback",
                      "color: #8b5cf6; font-weight: bold; font-size: 13px",
                    );
                    console.log(
                      "%cThis is where you would save to your API:",
                      "color: #6b7280",
                    );
                    console.log(data);
                    console.log(
                      '%c💡 In production: await fetch("/api/settings", { method: "PUT", body: JSON.stringify(data) })',
                      "color: #f59e0b",
                    );
                  }}
                >
                  <Settings.Dialog>
                    <Settings.Trigger>
                      <Button>Open Full Settings</Button>
                    </Settings.Trigger>
                    <Settings.Content>
                      <Settings.Header
                        title="Settings"
                        description="Manage your account settings and preferences."
                      />
                      <Settings.Body>
                        <Settings.Section title="Account">
                          <Settings.TextField
                            name="username"
                            label="Username"
                          />
                          <Settings.TextField
                            name="email"
                            label="Email"
                            type="email"
                          />
                        </Settings.Section>
                        <Settings.Section title="Preferences">
                          <Settings.Toggle
                            name="notifications"
                            label="Enable notifications"
                          />
                          <Settings.Toggle name="darkMode" label="Dark mode" />
                        </Settings.Section>
                      </Settings.Body>
                      <Settings.Footer>
                        <Settings.ResetButton />
                        <Settings.SaveButton />
                      </Settings.Footer>
                    </Settings.Content>
                  </Settings.Dialog>
                </Settings.Provider>

                <div className="bg-muted/30 p-6 rounded-lg border space-y-3">
                  <h4 className="font-semibold text-base">
                    LEGO Philosophy in Action
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Each piece is a separate component. Add, remove, or
                    rearrange them freely. This is the power of true
                    composition!
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="transition-colors hover:bg-accent/5">
              <CardHeader>
                <CardTitle>Minimal Profile Editor</CardTitle>
                <CardDescription>
                  Same components, different layout - just 2 fields
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Settings.Provider
                  initialState={{ name: "Jane", bio: "" }}
                  onSave={(data) => {
                    console.log(
                      "%c💾 Profile Editor - onSave",
                      "color: #8b5cf6; font-weight: bold; font-size: 13px",
                    );
                    console.log(data);
                  }}
                >
                  <Settings.Dialog>
                    <Settings.Trigger>
                      <Button variant="outline">Edit Profile</Button>
                    </Settings.Trigger>
                    <Settings.Content>
                      <Settings.Header
                        title="Edit Profile"
                        description="Update your public profile"
                      />
                      <Settings.Body>
                        <Settings.TextField name="name" label="Display Name" />
                        <Settings.TextField name="bio" label="Bio" />
                      </Settings.Body>
                      <Settings.Footer>
                        <Settings.SaveButton>
                          Update Profile
                        </Settings.SaveButton>
                      </Settings.Footer>
                    </Settings.Content>
                  </Settings.Dialog>
                </Settings.Provider>

                <div className="bg-muted/30 p-6 rounded-lg border space-y-3">
                  <h4 className="font-semibold text-base">
                    Build What You Need
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Use only the blocks you need. No footer? Don't include it.
                    Need different fields? Just swap them out!
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="transition-colors hover:bg-accent/5">
              <CardHeader>
                <CardTitle>Inline Preferences Panel</CardTitle>
                <CardDescription>
                  No dialog needed - compose inline anywhere
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Settings.Provider
                  initialState={{
                    emailAlerts: true,
                    pushNotifications: false,
                    weeklyDigest: true,
                  }}
                  onSave={(data) => {
                    console.log(
                      "%c💾 Preferences - onSave",
                      "color: #8b5cf6; font-weight: bold; font-size: 13px",
                    );
                    console.log(data);
                  }}
                >
                  <div className="border rounded-lg p-6">
                    <Settings.Body>
                      <Settings.Toggle
                        name="emailAlerts"
                        label="Email alerts"
                        description="Receive important updates via email"
                      />
                      <Settings.Toggle
                        name="pushNotifications"
                        label="Push notifications"
                        description="Get notified about new activity"
                      />
                      <Settings.Toggle
                        name="weeklyDigest"
                        label="Weekly digest"
                        description="Summary of activity every Monday"
                      />
                    </Settings.Body>
                    <div className="mt-4 pt-4 border-t">
                      <Settings.SaveButton>
                        Save Preferences
                      </Settings.SaveButton>
                    </div>
                  </div>
                </Settings.Provider>

                <div className="bg-muted/30 p-6 rounded-lg border space-y-3">
                  <h4 className="font-semibold text-base">
                    Ultimate Flexibility
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    No Settings.Dialog? No problem! Use components inline,
                    embedded in your layout, or anywhere you need them.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Separator className="my-16" />

        <Card className="transition-colors hover:bg-accent/5">
          <CardHeader>
            <CardTitle className="text-2xl">Want to See More?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Check out the comparison page to see how this pattern simplifies
              your code.
            </p>
            <Button asChild size="lg" className="transition-colors">
              <Link href="/comparison">View Before vs After Comparison</Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
