"use client";

import { APIProvider, Map } from "@vis.gl/react-google-maps";
import { Loader2, MapPin, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "../ui/card";

interface MapPlaceholderProps {
    location: { latitude: number | null; longitude: number | null; };
    loading: boolean;
    error: string | null;
}

export function MapPlaceholder({ location, loading, error }: MapPlaceholderProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
        <Card className="h-full flex items-center justify-center">
            <CardContent className="text-center p-6">
                <AlertTriangle className="mx-auto h-12 w-12 text-destructive" />
                <h3 className="mt-4 text-lg font-medium">Map Unavailable</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                    A Google Maps API key is required. Please set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in your environment variables.
                </p>
            </CardContent>
        </Card>
    );
  }

  const position = location.latitude && location.longitude ? { lat: location.latitude, lng: location.longitude } : { lat: 51.5072, lng: -0.1276 };

  return (
    <div className="h-full w-full rounded-lg overflow-hidden border">
        {loading && (
            <div className="h-full w-full flex flex-col items-center justify-center bg-muted">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                <p className="mt-2 text-muted-foreground">Loading Map...</p>
            </div>
        )}
        {error && !loading && (
            <div className="h-full w-full flex flex-col items-center justify-center bg-muted">
                <MapPin className="h-8 w-8 text-destructive" />
                <p className="mt-2 text-destructive text-center">{error}</p>
            </div>
        )}
        {!loading && !error && (
            <APIProvider apiKey={apiKey}>
                <Map
                    defaultCenter={position}
                    defaultZoom={13}
                    gestureHandling={'greedy'}
                    disableDefaultUI={true}
                    mapId="sentinel-map"
                />
            </APIProvider>
        )}
    </div>
  );
}
