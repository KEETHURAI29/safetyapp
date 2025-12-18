import { SosButton } from "@/components/dashboard/SosButton";
import { VoiceCommand } from "@/components/dashboard/VoiceCommand";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function DashboardPage() {
  return (
    <div className="flex flex-col h-full bg-background">
       <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
        <SidebarTrigger className="md:hidden"/>
        <h1 className="text-xl font-semibold md:text-2xl font-headline">Dashboard</h1>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 gap-8">
        <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight">Need Help?</h2>
            <p className="text-muted-foreground">Press the button below to send an emergency alert.</p>
        </div>
        
        <SosButton />

        <div className="absolute bottom-8 w-full px-4">
          <Card className="max-w-md mx-auto">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg">Voice Command</CardTitle>
                <CardDescription>Activate SOS with your voice.</CardDescription>
            </CardHeader>
            <CardContent>
                <VoiceCommand />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
