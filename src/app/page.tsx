import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-background to-purple-100 p-8 text-center">
      <div className="flex flex-col items-center gap-6 max-w-2xl">
        <div className="rounded-full bg-primary/10 p-4 border-2 border-primary/20">
          <ShieldCheck className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground font-headline">
          Welcome to Sentinel
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
          Your personal safety companion. Alert your trusted contacts and get help fast when you need it most.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/signup">Get Started</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
            <Link href="/login">Log In</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
