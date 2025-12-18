import useSWR from "swr";
import { api } from "../api";
import type { AgentStatus, AgentRun } from "@/types";

export function useAgentStatus() {
  const { data, error, isLoading, mutate } = useSWR<AgentStatus[]>(
    "agent-status",
    api.getAgentStatus,
    {
      refreshInterval: 10000, // Poll every 10 seconds
    }
  );

  return {
    statuses: data ?? [],
    isLoading,
    isError: !!error,
    error,
    mutate,
  };
}

export function useAgentRuns(agentType?: string, limit = 20) {
  const { data, error, isLoading, mutate } = useSWR<AgentRun[]>(
    ["agent-runs", agentType, limit],
    () => api.getAgentRuns({ agent_type: agentType, limit }),
    {
      revalidateOnFocus: true,
    }
  );

  return {
    runs: data ?? [],
    isLoading,
    isError: !!error,
    error,
    mutate,
  };
}

export function useAgentRun(runId: string) {
  const { data, error, isLoading, mutate } = useSWR<AgentRun>(
    runId ? ["agent-run", runId] : null,
    () => api.getAgentRun(runId),
    {
      refreshInterval: (data) =>
        data?.status === "running" ? 2000 : 0, // Poll if running
    }
  );

  return {
    run: data,
    isLoading,
    isError: !!error,
    error,
    mutate,
  };
}
