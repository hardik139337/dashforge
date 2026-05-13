"use client";

import { useState } from "react";

function ToggleSwitch({ active, onToggle }: { active: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`toggle-switch ${active ? "active" : ""}`}
      aria-pressed={active}
    />
  );
}

export default function SettingsPage() {
  const [profile, setProfile] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    bio: "Full-stack developer and product designer with 10+ years of experience building SaaS products.",
  });

  const [notifPrefs, setNotifPrefs] = useState({
    emailNotifications: true,
    pushNotifications: true,
    weeklyDigest: false,
    marketingEmails: false,
    securityAlerts: true,
    orderUpdates: true,
  });

  const [security, setSecurity] = useState({
    twoFactor: false,
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [saved, setSaved] = useState<string | null>(null);

  const handleSave = (section: string) => {
    setSaved(section);
    setTimeout(() => setSaved(null), 2000);
  };

  return (
    <div>
      {/* Page title */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
        <p className="text-sm text-slate-500 mt-1">Manage your account settings and preferences.</p>
      </div>

      <div className="max-w-3xl space-y-6">
        {/* Profile Section */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">Profile Information</h2>
              <p className="text-sm text-slate-500 mt-0.5">Update your personal details.</p>
            </div>
            {saved === "profile" && (
              <span className="text-sm text-emerald-600 font-medium flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
                Saved
              </span>
            )}
          </div>

          {/* Avatar */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xl font-semibold">JD</span>
            </div>
            <div>
              <button className="btn-secondary text-sm">Change Avatar</button>
              <p className="text-xs text-slate-400 mt-1">JPG, PNG, or GIF. Max 2MB.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">First Name</label>
              <input
                type="text"
                value={profile.firstName}
                onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Last Name</label>
              <input
                type="text"
                value={profile.lastName}
                onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                className="input-field"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="input-field"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Bio</label>
              <textarea
                rows={3}
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="input-field resize-none"
              />
            </div>
          </div>
          <div className="flex justify-end mt-6">
            <button onClick={() => handleSave("profile")} className="btn-primary">Save Changes</button>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">Notification Preferences</h2>
              <p className="text-sm text-slate-500 mt-0.5">Choose what you want to be notified about.</p>
            </div>
            {saved === "notifications" && (
              <span className="text-sm text-emerald-600 font-medium flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
                Saved
              </span>
            )}
          </div>

          <div className="space-y-4">
            {[
              { key: "emailNotifications" as const, label: "Email Notifications", desc: "Receive notifications via email" },
              { key: "pushNotifications" as const, label: "Push Notifications", desc: "Receive push notifications in your browser" },
              { key: "weeklyDigest" as const, label: "Weekly Digest", desc: "Get a weekly summary of your activity" },
              { key: "marketingEmails" as const, label: "Marketing Emails", desc: "Receive tips, product updates, and offers" },
              { key: "securityAlerts" as const, label: "Security Alerts", desc: "Get notified about security-related events" },
              { key: "orderUpdates" as const, label: "Order Updates", desc: "Get notified when an order status changes" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-medium text-slate-700">{item.label}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                </div>
                <ToggleSwitch
                  active={notifPrefs[item.key]}
                  onToggle={() =>
                    setNotifPrefs({ ...notifPrefs, [item.key]: !notifPrefs[item.key] })
                  }
                />
              </div>
            ))}
          </div>
          <div className="flex justify-end mt-6 pt-4 border-t border-slate-100">
            <button onClick={() => handleSave("notifications")} className="btn-primary">Save Preferences</button>
          </div>
        </div>

        {/* Security Section */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">Security</h2>
              <p className="text-sm text-slate-500 mt-0.5">Manage your password and security settings.</p>
            </div>
            {saved === "security" && (
              <span className="text-sm text-emerald-600 font-medium flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
                Saved
              </span>
            )}
          </div>

          {/* 2FA */}
          <div className="flex items-center justify-between py-3 mb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700">Two-Factor Authentication</p>
                <p className="text-xs text-slate-400 mt-0.5">Add an extra layer of security to your account</p>
              </div>
            </div>
            <ToggleSwitch
              active={security.twoFactor}
              onToggle={() => setSecurity({ ...security, twoFactor: !security.twoFactor })}
            />
          </div>

          {/* Change Password */}
          <div className="space-y-4 mt-4">
            <h3 className="text-sm font-semibold text-slate-700">Change Password</h3>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Current Password</label>
              <input
                type="password"
                value={security.currentPassword}
                onChange={(e) => setSecurity({ ...security, currentPassword: e.target.value })}
                className="input-field"
                placeholder="Enter current password"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">New Password</label>
                <input
                  type="password"
                  value={security.newPassword}
                  onChange={(e) => setSecurity({ ...security, newPassword: e.target.value })}
                  className="input-field"
                  placeholder="Enter new password"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Confirm Password</label>
                <input
                  type="password"
                  value={security.confirmPassword}
                  onChange={(e) => setSecurity({ ...security, confirmPassword: e.target.value })}
                  className="input-field"
                  placeholder="Confirm new password"
                />
              </div>
            </div>
          </div>
          <div className="flex justify-end mt-6">
            <button onClick={() => handleSave("security")} className="btn-primary">Update Password</button>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="card p-6 border-red-200">
          <h2 className="text-lg font-semibold text-red-700">Danger Zone</h2>
          <p className="text-sm text-slate-500 mt-0.5 mb-4">Irreversible and destructive actions.</p>
          <div className="flex items-center justify-between py-3 border-b border-slate-100">
            <div>
              <p className="text-sm font-medium text-slate-700">Delete Account</p>
              <p className="text-xs text-slate-400 mt-0.5">Permanently delete your account and all associated data.</p>
            </div>
            <button className="text-sm font-medium text-red-600 border border-red-200 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
