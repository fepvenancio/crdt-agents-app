"use client";

import { useIntegrations, useMyIntegrations } from "@/lib/hooks/useIntegrations";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Check, Plus } from "lucide-react";

export default function IntegrationsPage() {
  const { integrations, isLoading: integrationsLoading } = useIntegrations();
  const { integrations: myIntegrations, isLoading: myLoading } = useMyIntegrations();

  const connectedSlugs = new Set(
    myIntegrations
      .filter((i) => i.status === "connected")
      .map((i) => i.integration?.slug)
  );

  if (integrationsLoading || myLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Integrations</h1>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Integrations</h1>
        <p className="text-muted-foreground">
          Connect your data sources to start getting AI-powered insights
        </p>
      </div>

      {/* Connected integrations */}
      {myIntegrations.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold mb-4">Connected</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {myIntegrations
              .filter((i) => i.status === "connected")
              .map((userInt) => (
                <Card key={userInt.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">
                        {userInt.integration?.name}
                      </CardTitle>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        <Check className="h-3 w-3 mr-1" />
                        Connected
                      </Badge>
                    </div>
                    <CardDescription>
                      {userInt.integration?.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Last synced:{" "}
                      {userInt.last_sync_at
                        ? new Date(userInt.last_sync_at).toLocaleString()
                        : "Never"}
                    </p>
                    <Link href={`/integrations/${userInt.integration?.slug}/connect`}>
                      <Button variant="outline" size="sm">
                        Manage
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      )}

      {/* Available integrations */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Available Integrations</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {integrations
            .filter((i) => !connectedSlugs.has(i.slug))
            .map((integration) => (
              <Card key={integration.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{integration.name}</CardTitle>
                    <Badge variant="outline">{integration.category}</Badge>
                  </div>
                  <CardDescription>{integration.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={`/integrations/${integration.slug}/connect`}>
                    <Button size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Connect
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>
    </div>
  );
}
