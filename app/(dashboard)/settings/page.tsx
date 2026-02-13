"use client";

import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight text-charcoal">
        Settings
      </h1>
      <p className="mt-1 text-sm text-charcoal/70">
        Manage your account and preferences
      </p>
      <div className="mt-8 flex flex-col items-center justify-center rounded-xl border border-surface-border bg-white py-16 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-muted text-charcoal/50">
          <Settings className="h-7 w-7" />
        </div>
        <p className="mt-4 text-charcoal/70">Settings section coming soon.</p>
      </div>
    </div>
  );
}
