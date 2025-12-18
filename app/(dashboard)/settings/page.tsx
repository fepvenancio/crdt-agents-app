"use client";

import { useUser } from "@clerk/nextjs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ChevronRight, User, Bell, Sliders } from "lucide-react";

const settingsLinks = [
  {
    title: "Account",
    description: "Manage your account settings and preferences",
    href: "/settings/account",
    icon: User,
  },
  {
    title: "Indicators",
    description: "Configure thresholds and alert settings",
    href: "/settings/indicators",
    icon: Sliders,
  },
  {
    title: "Notifications",
    description: "Manage how you receive alerts and updates",
    href: "/settings/notifications",
    icon: Bell,
    disabled: true,
  },
];

export default function SettingsPage() {
  const { user } = useUser();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account and preferences
        </p>
      </div>

      {/* User info */}
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center gap-4">
          {user?.imageUrl && (
            <img
              src={user.imageUrl}
              alt={user.fullName || "Profile"}
              className="h-16 w-16 rounded-full"
            />
          )}
          <div>
            <p className="font-medium">{user?.fullName || "User"}</p>
            <p className="text-sm text-muted-foreground">
              {user?.primaryEmailAddress?.emailAddress}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Settings links */}
      <div className="grid gap-4">
        {settingsLinks.map((link) => (
          <Link
            key={link.href}
            href={link.disabled ? "#" : link.href}
            className={link.disabled ? "pointer-events-none opacity-50" : ""}
          >
            <Card className="hover:bg-accent/50 transition-colors">
              <CardContent className="flex items-center p-4">
                <link.icon className="h-5 w-5 mr-4 text-muted-foreground" />
                <div className="flex-1">
                  <p className="font-medium">{link.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {link.description}
                  </p>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
