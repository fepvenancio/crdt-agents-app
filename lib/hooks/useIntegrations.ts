import useSWR from "swr";
import { api } from "../api";
import type { Integration, UserIntegration } from "@/types";

export function useIntegrations() {
  const { data, error, isLoading } = useSWR<Integration[]>(
    "integrations",
    api.getIntegrations,
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000, // Cache for 1 minute
    }
  );

  return {
    integrations: data ?? [],
    isLoading,
    isError: !!error,
    error,
  };
}

export function useIntegration(slug: string) {
  const { data, error, isLoading } = useSWR<Integration>(
    slug ? ["integration", slug] : null,
    () => api.getIntegration(slug)
  );

  return {
    integration: data,
    isLoading,
    isError: !!error,
    error,
  };
}

export function useMyIntegrations() {
  const { data, error, isLoading, mutate } = useSWR<UserIntegration[]>(
    "my-integrations",
    api.getMyIntegrations,
    {
      revalidateOnFocus: true,
    }
  );

  return {
    integrations: data ?? [],
    isLoading,
    isError: !!error,
    error,
    mutate,
  };
}

export function useIntegrationStatus(slug: string) {
  const { data, error, isLoading, mutate } = useSWR(
    slug ? ["integration-status", slug] : null,
    () => api.getIntegrationStatus(slug),
    {
      refreshInterval: 5000, // Poll every 5 seconds
    }
  );

  return {
    status: data,
    isLoading,
    isError: !!error,
    error,
    mutate,
  };
}
