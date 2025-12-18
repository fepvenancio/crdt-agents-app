/**
 * TypeScript types matching backend API schemas.
 */

// ============================================================================
// User
// ============================================================================

export interface User {
  id: string;
  clerk_id: string;
  email: string;
  name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  owner_id: string;
  created_at: string;
  role?: string;
}

// ============================================================================
// Integration
// ============================================================================

export interface Integration {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  icon_url: string | null;
  category: string;
  auth_type: "oauth" | "api_key" | "connection_string";
  config_schema: Record<string, any> | null;
  is_active: boolean;
}

export interface UserIntegration {
  id: string;
  organization_id: string;
  integration_id: string;
  integration?: Integration;
  status: "pending" | "connected" | "error" | "disconnected";
  last_sync_at: string | null;
  error_message: string | null;
  created_at: string;
}

// ============================================================================
// Finding
// ============================================================================

export type FindingType = "insight" | "anomaly" | "trend" | "alert";

export interface Finding {
  id: string;
  organization_id: string;
  user_integration_id: string | null;
  source: string;
  type: FindingType;
  content: string;
  confidence: number;
  metadata: Record<string, any>;
  is_read: boolean;
  is_dismissed: boolean;
  created_at: string;
}

export interface FindingsResponse {
  findings: Finding[];
  total: number;
  page: number;
  per_page: number;
}

export interface FindingsSummary {
  total: number;
  unread: number;
  by_type: Record<string, number>;
  by_source: Record<string, number>;
}

// ============================================================================
// Agent
// ============================================================================

export interface AgentRun {
  id: string;
  organization_id: string;
  user_integration_id: string;
  agent_type: string;
  status: "running" | "completed" | "failed";
  findings_count: number;
  started_at: string;
  completed_at: string | null;
  error_message: string | null;
}

export interface AgentStatus {
  integration_slug: string;
  is_connected: boolean;
  last_run: AgentRun | null;
  is_running: boolean;
}

// ============================================================================
// Indicator
// ============================================================================

export interface IndicatorConfig {
  id?: string;
  organization_id?: string;
  indicator_type: string;
  threshold_value: number;
  comparison: "gt" | "gte" | "lt" | "lte" | "eq";
  severity: "info" | "warning" | "critical";
  is_enabled: boolean;
  description?: string;
  is_customized?: boolean;
}
