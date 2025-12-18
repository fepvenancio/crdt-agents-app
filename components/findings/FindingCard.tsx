"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatRelativeTime } from "@/lib/utils";
import type { Finding, FindingType } from "@/types";
import { Lightbulb, AlertTriangle, TrendingUp, Bell } from "lucide-react";

const typeIcons: Record<FindingType, React.ReactNode> = {
  insight: <Lightbulb className="h-4 w-4 text-blue-500" />,
  anomaly: <AlertTriangle className="h-4 w-4 text-yellow-500" />,
  trend: <TrendingUp className="h-4 w-4 text-green-500" />,
  alert: <Bell className="h-4 w-4 text-red-500" />,
};

interface FindingCardProps {
  finding: Finding;
  onClick?: () => void;
}

export function FindingCard({ finding, onClick }: FindingCardProps) {
  return (
    <Card
      className={`cursor-pointer transition-colors hover:bg-accent/50 ${
        !finding.is_read ? "border-l-4 border-l-primary" : ""
      }`}
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="mt-0.5">{typeIcons[finding.type]}</div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant={finding.type as any}>{finding.type}</Badge>
              <Badge variant="outline" className="capitalize">
                {finding.source}
              </Badge>
              <span className="text-xs text-muted-foreground ml-auto">
                {formatRelativeTime(finding.created_at)}
              </span>
            </div>
            <p className="text-sm line-clamp-2">{finding.content}</p>
            {finding.confidence < 0.7 && (
              <p className="text-xs text-muted-foreground mt-1">
                Confidence: {Math.round(finding.confidence * 100)}%
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
