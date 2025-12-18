"use client";

import { useLocation } from "@/hooks/use-location";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { MapPlaceholder } from "@/components/dashboard/MapPlaceholder";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AlertCircle, Hospital, Loader2, Shield } from "lucide-react";

// Mock data for nearby places
const safePlaces = [
    { name: "City General Hospital", type: "hospital", distance: "0.8 miles" },
    { name: "Downtown Police Precinct", type: "police", distance: "1.2 miles" },
    { name: "Community Health Clinic", type: "hospital", distance: "1.5 miles" },
    { name: "North Division Police Station", type: "police", distance: "2.1 miles" },
]

export default function SafePlacesPage() {
  const { location, loading, error } = useLocation();

  return (
    <div className="flex flex-col h-full">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-xl font-semibold md:text-2xl font-headline">
          Nearby Safe Places
        </h1>
      </header>

      <main className="flex-1 grid md:grid-cols-2 gap-6 p-4 md:p-6">
        <div className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Your Location</CardTitle>
                    <CardDescription>We use your location to find safe places near you.</CardDescription>
                </CardHeader>
                <CardContent>
                    {loading && <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="animate-spin h-4 w-4"/><span>Fetching your location...</span></div>}
                    {error && <div className="flex items-center gap-2 text-destructive"><AlertCircle className="h-4 w-4" /><span>Error: {error}</span></div>}
                    {location.latitude && location.longitude && (
                        <div className="text-sm font-mono bg-muted p-2 rounded-md">
                            Lat: {location.latitude.toFixed(5)}, Lon: {location.longitude.toFixed(5)}
                        </div>
                    )}
                </CardContent>
            </Card>
            <Card className="flex-1">
                <CardHeader>
                    <CardTitle>Safe Places List</CardTitle>
                    <CardDescription>Police stations and hospitals near your current location.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {safePlaces.map((place, index) => (
                            <li key={index} className="flex items-center gap-4">
                                <div className="p-2 bg-primary/10 rounded-full">
                                    {place.type === 'hospital' ? <Hospital className="h-5 w-5 text-primary"/> : <Shield className="h-5 w-5 text-primary"/>}
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium">{place.name}</p>
                                    <p className="text-sm text-muted-foreground">{place.distance}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
        <div className="min-h-[400px] md:min-h-0">
             <MapPlaceholder location={location} loading={loading} error={error} />
        </div>
      </main>
    </div>
  );
}
