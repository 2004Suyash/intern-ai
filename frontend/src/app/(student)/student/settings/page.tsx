"use client";

import { useState } from "react";
import {
  BellRingIcon,
  KeyRoundIcon,
  LogOutIcon,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/hooks/useAuth";

export default function StudentSettingsPage() {
  const { signOut } = useAuth();
  const [passwordSaved, setPasswordSaved] = useState(false);

  const [notifications, setNotifications] = useState({
    applications: true,
    recommendations: true,
    allocations: true,
    system: false,
  });

  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordSaved(true);
    setTimeout(() => setPasswordSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader title="Settings" />

      {/* Password & Security */}
      <form
        onSubmit={handlePasswordUpdate}
        className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-4"
      >
        <div className="flex items-center gap-2 border-b border-border/60 pb-3">
          <KeyRoundIcon className="size-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Password &amp; Security</h3>
        </div>

        <div className="space-y-3.5 max-w-md">
          <div className="space-y-1.5">
            <Label htmlFor="cur-pw" className="text-xs font-medium text-muted-foreground">
              Current Password
            </Label>
            <Input id="cur-pw" type="password" placeholder="••••••••" className="rounded-xl" />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="new-pw" className="text-xs font-medium text-muted-foreground">
              New Password
            </Label>
            <Input id="new-pw" type="password" placeholder="••••••••" className="rounded-xl" />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="conf-pw" className="text-xs font-medium text-muted-foreground">
              Confirm New Password
            </Label>
            <Input id="conf-pw" type="password" placeholder="••••••••" className="rounded-xl" />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <Button type="submit" variant="outline" size="sm" className="rounded-xl font-medium">
            Update Password
          </Button>
          {passwordSaved && (
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              Password updated
            </span>
          )}
        </div>
      </form>

      {/* Notification Preferences */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-border/60 pb-3">
          <BellRingIcon className="size-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Notification Preferences</h3>
        </div>

        <div className="divide-y divide-border/60 rounded-xl border border-border/60 bg-muted/15">
          {(Object.keys(notifications) as (keyof typeof notifications)[]).map((key) => (
            <div key={key} className="flex items-center justify-between gap-4 px-4 py-3">
              <div>
                <Label className="capitalize text-xs font-semibold text-foreground block">
                  {key} Alerts
                </Label>
                <span className="text-[11px] text-muted-foreground">
                  Email and in-app updates for {key}
                </span>
              </div>
              <Switch
                checked={notifications[key]}
                onCheckedChange={(val) =>
                  setNotifications((prev) => ({ ...prev, [key]: val }))
                }
              />
            </div>
          ))}
        </div>
      </div>

      {/* Session */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Account Session</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Sign out of your active session on this device.
          </p>
        </div>

        <Button
          variant="destructive"
          size="sm"
          onClick={signOut}
          className="gap-2 self-start rounded-xl font-medium sm:self-center cursor-pointer"
        >
          <LogOutIcon className="size-3.5" />
          <span>Sign Out</span>
        </Button>
      </div>
    </div>
  );
}
