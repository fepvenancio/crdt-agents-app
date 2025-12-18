"use client";

import { useFindings } from "@/lib/hooks/useFindings";
import { useAgentStatus } from "@/lib/hooks/useAgentStatus";
import { FindingCard } from "@/components/findings/FindingCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, TrendingUp, Lightbulb, Bell } from "lucide-react";

export default function DashboardPage() {
  const { findings, isLoading: findingsLoading } = useFindings({ limit: 10 });
  const { statuses, isLoading: statusLoading } = useAgentStatus();

  const findingsByType = findings.reduce(
    (acc, f) => {
      acc[f.type] = (acc[f.type] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your connected integrations and findings
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Findings</CardTitle>
            <FileSearch className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{findings.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Insights</CardTitle>
            <Lightbulb className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{findingsByType.insight || 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Anomalies</CardTitle>
            <AlertCircle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{findingsByType.anomaly || 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Alerts</CardTitle>
            <Bell className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{findingsByType.alert || 0}</div>
          </CardContent>
        </Card>
      </div>

      {/* Agent Status */}
      <Card>
        <CardHeader>
          <CardTitle>Agent Status</CardTitle>
        </CardHeader>
        <CardContent>
          {statusLoading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : statuses.length === 0 ? (
            <p className="text-muted-foreground">
              No integrations connected yet.{" "}
              <a href="/integrations" className="text-primary hover:underline">
                Connect one
              </a>
            </p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {statuses.map((status) => (
                <div
                  key={status.integration_slug}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div>
                    <p className="font-medium capitalize">
                      {status.integration_slug} Agent
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {status.is_running
                        ? "Running..."
                        : status.last_run
                        ? `Last run: ${new Date(
                            status.last_run.completed_at
                          ).toLocaleString()}`
                        : "Never run"}
                    </p>
                  </div>
                  <div
                    className={`h-3 w-3 rounded-full ${
                      status.is_running
                        ? "bg-yellow-500 animate-pulse"
                        : status.is_connected
                        ? "bg-green-500"
                        : "bg-gray-300"
                    }`}
                  />
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Findings */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Findings</CardTitle>
        </CardHeader>
        <CardContent>
          {findingsLoading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : findings.length === 0 ? (
            <p className="text-muted-foreground">
              No findings yet. Connect an integration and run an agent to get started.
            </p>
          ) : (
            <div className="space-y-4">
              {findings.slice(0, 5).map((finding) => (
                <FindingCard key={finding.id} finding={finding} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// Temporary icon component
function FileSearch({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <circle cx="11.5" cy="14.5" r="2.5" />
      <line x1="13.25" y1="16.25" x2="15" y2="18" />
    </svg>
  );
}
