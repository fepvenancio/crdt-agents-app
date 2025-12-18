/**
 * API client for communicating with the backend.
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

async function fetchWithAuth(
  endpoint: string,
  options: RequestInit = {}
): Promise<any> {
  // Get the Clerk session token from the cookie or session
  // This will be automatically handled by Clerk's middleware
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    credentials: "include",
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "Unknown error" }));
    throw new ApiError(response.status, error.detail || "Request failed");
  }

  return response.json();
}

export const api = {
  // ============================================================================
  // Auth
  // ============================================================================

  getCurrentUser: () => fetchWithAuth("/api/auth/me"),

  // ============================================================================
  // Integrations (Marketplace)
  // ============================================================================

  getIntegrations: () => fetchWithAuth("/api/integrations"),

  getIntegration: (slug: string) => fetchWithAuth(`/api/integrations/${slug}`),

  // ============================================================================
  // User Integrations (Connected)
  // ============================================================================

  getMyIntegrations: () => fetchWithAuth("/api/me/integrations"),

  connectIntegration: (slug: string, credentials: Record<string, string>) =>
    fetchWithAuth(`/api/me/integrations/${slug}/connect`, {
      method: "POST",
      body: JSON.stringify({ credentials }),
    }),

  disconnectIntegration: (slug: string) =>
    fetchWithAuth(`/api/me/integrations/${slug}`, {
      method: "DELETE",
    }),

  getIntegrationStatus: (slug: string) =>
    fetchWithAuth(`/api/me/integrations/${slug}/status`),

  // ============================================================================
  // Findings
  // ============================================================================

  getFindings: (params?: {
    page?: number;
    per_page?: number;
    type?: string;
    source?: string;
    is_read?: boolean;
  }) => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set("page", String(params.page));
    if (params?.per_page) searchParams.set("per_page", String(params.per_page));
    if (params?.type) searchParams.set("type", params.type);
    if (params?.source) searchParams.set("source", params.source);
    if (params?.is_read !== undefined)
      searchParams.set("is_read", String(params.is_read));

    const query = searchParams.toString();
    return fetchWithAuth(`/api/findings${query ? `?${query}` : ""}`);
  },

  getFinding: (id: string) => fetchWithAuth(`/api/findings/${id}`),

  updateFinding: (id: string, data: { is_read?: boolean; is_dismissed?: boolean }) =>
    fetchWithAuth(`/api/findings/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  getFindingsSummary: () => fetchWithAuth("/api/findings/summary"),

  markAllRead: () =>
    fetchWithAuth("/api/findings/mark-all-read", { method: "POST" }),

  // ============================================================================
  // Agents
  // ============================================================================

  getAgentStatus: () => fetchWithAuth("/api/agents/status"),

  runAgent: (agentType: string) =>
    fetchWithAuth(`/api/agents/${agentType}/run`, { method: "POST" }),

  getAgentRuns: (params?: { limit?: number; agent_type?: string }) => {
    const searchParams = new URLSearchParams();
    if (params?.limit) searchParams.set("limit", String(params.limit));
    if (params?.agent_type) searchParams.set("agent_type", params.agent_type);

    const query = searchParams.toString();
    return fetchWithAuth(`/api/agents/runs${query ? `?${query}` : ""}`);
  },

  getAgentRun: (runId: string) => fetchWithAuth(`/api/agents/runs/${runId}`),

  // ============================================================================
  // Indicators
  // ============================================================================

  getIndicators: () => fetchWithAuth("/api/indicators"),

  getIndicator: (type: string) => fetchWithAuth(`/api/indicators/${type}`),

  updateIndicator: (
    type: string,
    data: {
      threshold_value?: number;
      comparison?: string;
      severity?: string;
      is_enabled?: boolean;
    }
  ) =>
    fetchWithAuth(`/api/indicators/${type}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  resetIndicator: (type: string) =>
    fetchWithAuth(`/api/indicators/${type}`, { method: "DELETE" }),
};

export { ApiError };
