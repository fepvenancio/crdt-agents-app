"use client";

import { useState } from "react";
import { useFindings } from "@/lib/hooks/useFindings";
import { FindingCard } from "@/components/findings/FindingCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";
import type { FindingType } from "@/types";

const TYPES: (FindingType | "all")[] = ["all", "insight", "anomaly", "trend", "alert"];
const SOURCES = ["all", "stripe", "postgres"];

export default function FindingsPage() {
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [page, setPage] = useState(1);

  const { findings, total, isLoading, mutate } = useFindings({
    page,
    limit: 20,
    type: typeFilter === "all" ? undefined : typeFilter,
    source: sourceFilter === "all" ? undefined : sourceFilter,
  });

  const handleMarkAllRead = async () => {
    await api.markAllRead();
    mutate();
  };

  const totalPages = Math.ceil(total / 20);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Findings</h1>
          <p className="text-muted-foreground">
            {total} findings from your connected data sources
          </p>
        </div>
        <Button variant="outline" onClick={handleMarkAllRead}>
          Mark All Read
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <div>
          <span className="text-sm font-medium mr-2">Type:</span>
          {TYPES.map((type) => (
            <Badge
              key={type}
              variant={typeFilter === type ? "default" : "outline"}
              className="cursor-pointer mr-1"
              onClick={() => {
                setTypeFilter(type);
                setPage(1);
              }}
            >
              {type}
            </Badge>
          ))}
        </div>
        <div>
          <span className="text-sm font-medium mr-2">Source:</span>
          {SOURCES.map((source) => (
            <Badge
              key={source}
              variant={sourceFilter === source ? "default" : "outline"}
              className="cursor-pointer mr-1 capitalize"
              onClick={() => {
                setSourceFilter(source);
                setPage(1);
              }}
            >
              {source}
            </Badge>
          ))}
        </div>
      </div>

      {/* Findings list */}
      {isLoading ? (
        <p className="text-muted-foreground">Loading...</p>
      ) : findings.length === 0 ? (
        <p className="text-muted-foreground">
          No findings match your filters. Try adjusting the filters or connect more integrations.
        </p>
      ) : (
        <div className="space-y-3">
          {findings.map((finding) => (
            <FindingCard key={finding.id} finding={finding} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
