import { auth } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function Home() {
  const { userId } = auth();

  // If logged in, redirect to dashboard
  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="font-bold text-xl">CRDT Agents</div>
          <div className="flex gap-4">
            <Link
              href="/sign-in"
              className="px-4 py-2 text-sm font-medium hover:underline"
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            AI-Powered Business Analytics
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Connect your data sources - Stripe, PostgreSQL, and more.
            Get AI-generated insights automatically, without building custom integrations.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link
              href="/sign-up"
              className="rounded-md bg-primary px-6 py-3 text-lg font-medium text-primary-foreground hover:bg-primary/90"
            >
              Start Free Trial
            </Link>
            <Link
              href="#features"
              className="rounded-md border px-6 py-3 text-lg font-medium hover:bg-accent"
            >
              Learn More
            </Link>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-t bg-muted/50 py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              How It Works
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card rounded-lg p-6 border">
                <div className="text-4xl mb-4">1</div>
                <h3 className="text-xl font-semibold mb-2">Connect</h3>
                <p className="text-muted-foreground">
                  Connect your Stripe, PostgreSQL, or other data sources
                  in seconds with our secure integration.
                </p>
              </div>
              <div className="bg-card rounded-lg p-6 border">
                <div className="text-4xl mb-4">2</div>
                <h3 className="text-xl font-semibold mb-2">Analyze</h3>
                <p className="text-muted-foreground">
                  Our AI agents analyze your data continuously,
                  finding insights, anomalies, and trends.
                </p>
              </div>
              <div className="bg-card rounded-lg p-6 border">
                <div className="text-4xl mb-4">3</div>
                <h3 className="text-xl font-semibold mb-2">Act</h3>
                <p className="text-muted-foreground">
                  Receive actionable insights and alerts
                  to make data-driven decisions faster.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} CRDT Agents. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
