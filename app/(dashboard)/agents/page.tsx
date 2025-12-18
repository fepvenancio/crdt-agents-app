"use client";

import { useState } from "react";
import { useAgentStatus, useAgentRuns } from "@/lib/hooks/useAgentStatus";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";
import { formatRelativeTime } from "@/lib/utils";
import { Play, Loader2, CheckCircle, XCircle } from "lucide-react";

export default function AgentsPage() {
  const { statuses, isLoading: statusLoading, mutate: mutateStatus } = useAgentStatus();
  const { runs, isLoading: runsLoading, mutate: mutateRuns } = useAgentRuns(undefined, 10);
  const [runningAgents, setRunningAgents] = useState<Set<string>>(new Set());

  const handleRunAgent = async (agentType: string) => {
    setRunningAgents((prev) => new Set(prev).add(agentType));
    try {
      await api.runAgent(agentType);
      mutateStatus();
      mutateRuns();
    } catch (error) {
      console.error("Failed to run agent:", error);
    } finally {
      setRunningAgents((prev) => {
        const next = new Set(prev);
        next.delete(agentType);
        return next;
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Agents</h1>
        <p className="text-muted-foreground">
          Manage and run your AI analysis agents
        </p>
      </div>

      {/* Agent Status */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Connected Agents</h2>
        {statusLoading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : statuses.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center">
              <p className="text-muted-foreground">
                No integrations connected yet.{" "}
                <a href="/integrations" className="text-primary hover:underline">
                  Connect one
                </a>{" "}
                to start using agents.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {statuses.map((status) => (
              <Card key={status.integration_slug}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg capitalize">
                      {status.integration_slug} Agent
                    </CardTitle>
                    {status.is_running ? (
                      <Badge className="bg-yellow-100 text-yellow-800">
                        <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                        Running
                      </Badge>
                    ) : (
                      <Badge className="bg-green-100 text-green-800">Ready</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {status.last_run && (
                      <div className="text-sm text-muted-foreground">
                        <p>
                          Last run:{" "}
                          {formatRelativeTime(
                            status.last_run.completed_at || status.last_run.started_at
                          )}
                        </p>
                        <p>Findings: {status.last_run.findings_count}</p>
                      </div>
                    )}
                    <Button
                      onClick={() => handleRunAgent(status.integration_slug)}
                      disabled={status.is_running || runningAgents.has(status.integration_slug)}
                    >
                      {status.is_running || runningAgents.has(status.integration_slug) ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Running...
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Run Agent
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Recent Runs */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Recent Runs</h2>
        {runsLoading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : runs.length === 0 ? (
          <p className="text-muted-foreground">No agent runs yet.</p>
        ) : (
          <Card>
            <CardContent className="p-0">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4 font-medium">Agent</th>
                    <th className="text-left p-4 font-medium">Status</th>
                    <th className="text-left p-4 font-medium">Findings</th>
                    <th className="text-left p-4 font-medium">Started</th>
                    <th className="text-left p-4 font-medium">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {runs.map((run) => (
                    <tr key={run.id} className="border-b last:border-0">
                      <td className="p-4 capitalize">{run.agent_type}</td>
                      <td className="p-4">
                        {run.status === "completed" ? (
                          <Badge className="bg-green-100 text-green-800">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Completed
                          </Badge>
                        ) : run.status === "failed" ? (
                          <Badge className="bg-red-100 text-red-800">
                            <XCircle className="h-3 w-3 mr-1" />
                            Failed
                          </Badge>
                        ) : (
                          <Badge className="bg-yellow-100 text-yellow-800">
                            <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                            Running
                          </Badge>
                        )}
                      </td>
                      <td className="p-4">{run.findings_count}</td>
                      <td className="p-4">{formatRelativeTime(run.started_at)}</td>
                      <td className="p-4">
                        {run.completed_at
                          ? `${Math.round(
                              (new Date(run.completed_at).getTime() -
                                new Date(run.started_at).getTime()) /
                                1000
                            )}s`
                          : "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
