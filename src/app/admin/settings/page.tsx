'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Settings,
  ShieldCheck,
  Bell,
  Clock,
  CheckCircle2,
  Lock,
  Globe,
} from 'lucide-react';

export default function AdminSettingsPage() {
  const [savedNotice, setSavedNotice] = useState(false);

  const [settings, setSettings] = useState({
    platformName: 'MEDORA Health Technologies',
    supportPhone: '+1 (800) 482-MEDORA',
    supportEmail: 'care@medora-health.com',
    timezone: 'America/Chicago (Central Time)',
    sessionTimeoutMin: 15,
    enforce2FA: true,
    sendSmsReminders: true,
    emailReceipts: true,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="space-y-8 font-sans max-w-4xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#162226]">Platform Configuration & Security</h1>
          <p className="text-xs text-[#55666B] mt-1">
            Configure system parameters, HIPAA compliance enforcement, and notification preferences.
          </p>
        </div>
      </div>

      {savedNotice && (
        <div className="p-4 bg-[#E4F3EF] border border-[#D8EFE8] rounded-xl flex items-center gap-3 text-xs text-[#0D5C63] font-semibold animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-[#1F7A63]" />
          <span>Platform configuration successfully saved and synchronized!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* General Settings */}
        <Card className="border border-[#DCE4E2] bg-white rounded-xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-[#DCE4E2]">
            <Globe className="w-5 h-5 text-[#0D5C63]" />
            <h3 className="text-base font-bold text-[#162226]">General Platform Information</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-bold text-[#162226]">Platform Entity Name</label>
              <Input
                value={settings.platformName}
                onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
                className="bg-[#F7F8F5]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#162226]">Primary Timezone</label>
              <select
                value={settings.timezone}
                onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                className="w-full h-10 px-3 bg-[#F7F8F5] border border-[#DCE4E2] rounded-xl text-xs font-semibold"
              >
                <option>America/Chicago (Central Time)</option>
                <option>America/New_York (Eastern Time)</option>
                <option>America/Los_Angeles (Pacific Time)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-bold text-[#162226]">Support Phone Hotline</label>
              <Input
                value={settings.supportPhone}
                onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
                className="bg-[#F7F8F5]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#162226]">Support Email</label>
              <Input
                value={settings.supportEmail}
                onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                className="bg-[#F7F8F5]"
              />
            </div>
          </div>
        </Card>

        {/* HIPAA Security Settings */}
        <Card className="border border-[#DCE4E2] bg-white rounded-xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-[#DCE4E2]">
            <ShieldCheck className="w-5 h-5 text-[#1F7A63]" />
            <h3 className="text-base font-bold text-[#162226]">HIPAA Security & Session Governance</h3>
          </div>

          <div className="space-y-4 text-xs">
            <div className="space-y-1.5 max-w-xs">
              <label className="font-bold text-[#162226]">Automatic Inactivity Logout (Minutes)</label>
              <Input
                type="number"
                min="5"
                max="60"
                value={settings.sessionTimeoutMin}
                onChange={(e) => setSettings({ ...settings, sessionTimeoutMin: Number(e.target.value) })}
                className="bg-[#F7F8F5]"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <input
                type="checkbox"
                id="enforce2FA"
                checked={settings.enforce2FA}
                onChange={(e) => setSettings({ ...settings, enforce2FA: e.target.checked })}
                className="accent-[#0D5C63] w-4 h-4 rounded"
              />
              <label htmlFor="enforce2FA" className="font-bold text-[#162226]">
                Enforce Mandatory Multi-Factor Authentication (2FA) for Physician & Admin Logins
              </label>
            </div>
          </div>
        </Card>

        {/* Notifications & Patient Alerts */}
        <Card className="border border-[#DCE4E2] bg-white rounded-xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-[#DCE4E2]">
            <Bell className="w-5 h-5 text-[#E5A13A]" />
            <h3 className="text-base font-bold text-[#162226]">Automated Patient Communications</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="sendSms"
                checked={settings.sendSmsReminders}
                onChange={(e) => setSettings({ ...settings, sendSmsReminders: e.target.checked })}
                className="accent-[#0D5C63] w-4 h-4 rounded"
              />
              <label htmlFor="sendSms" className="font-bold text-[#162226]">
                Dispatch SMS Reminders 24 Hours & 2 Hours Prior to Consultation
              </label>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="emailReceipts"
                checked={settings.emailReceipts}
                onChange={(e) => setSettings({ ...settings, emailReceipts: e.target.checked })}
                className="accent-[#0D5C63] w-4 h-4 rounded"
              />
              <label htmlFor="emailReceipts" className="font-bold text-[#162226]">
                Automatically email itemized superbill receipts and payment confirmation
              </label>
            </div>
          </div>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" variant="primary" className="text-xs font-bold h-11 px-6 shadow-md shadow-[#0D5C63]/20">
            Save Platform Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
