import useSWR from "swr";
import { api } from "../api";
import type { Finding, FindingsResponse } from "@/types";

interface UseFindingsOptions {
  page?: number;
  limit?: number;
  type?: string;
  source?: string;
}

export function useFindings(options: UseFindingsOptions = {}) {
  const { page = 1, limit = 20, type, source } = options;

  const { data, error, isLoading, mutate } = useSWR<FindingsResponse>(
    ["findings", page, limit, type, source],
    () =>
      api.getFindings({
        page,
        per_page: limit,
        type,
        source,
      }),
    {
      revalidateOnFocus: false,
      dedupingInterval: 5000,
    }
  );

  return {
    findings: data?.findings ?? [],
    total: data?.total ?? 0,
    page: data?.page ?? page,
    perPage: data?.per_page ?? limit,
    isLoading,
    isError: !!error,
    error,
    mutate,
  };
}

export function useFinding(id: string) {
  const { data, error, isLoading, mutate } = useSWR<Finding>(
    id ? ["finding", id] : null,
    () => api.getFinding(id)
  );

  return {
    finding: data,
    isLoading,
    isError: !!error,
    error,
    mutate,
  };
}

export function useFindingsSummary() {
  const { data, error, isLoading } = useSWR(
    "findings-summary",
    api.getFindingsSummary,
    {
      revalidateOnFocus: false,
      dedupingInterval: 10000,
    }
  );

  return {
    summary: data,
    isLoading,
    isError: !!error,
  };
}
