"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Check, Loader2, Siren } from "lucide-react";
import { useEffect, useState, useRef } from "react";

type SosState = "idle" | "counting" | "triggered" | "sending";

export function SosButton() {
  const [sosState, setSosState] = useState<SosState>("idle");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  const startCountdown = () => {
    setIsDialogOpen(true);
    setSosState("counting");
    setCountdown(5);
  };

  const cancelCountdown = () => {
    setIsDialogOpen(false);
    setSosState("idle");
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const triggerSos = () => {
    setIsDialogOpen(false);
    setSosState("sending");

    // Simulate sending SMS
    setTimeout(() => {
      setSosState("triggered");
      toast({
        title: "🚨 Alert Sent!",
        description:
          "Your emergency contacts have been notified with your location.",
        variant: "destructive",
      });

      // Reset button state after a while
      setTimeout(() => setSosState("idle"), 10000);
    }, 1500);
  };

  useEffect(() => {
    if (sosState === "counting" && isDialogOpen) {
      timerRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            triggerSos();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [sosState, isDialogOpen]);

  const buttonContent = {
    idle: <Siren className="w-24 h-24" />,
    counting: <Siren className="w-24 h-24" />,
    sending: <Loader2 className="w-24 h-24 animate-spin" />,
    triggered: <Check className="w-24 h-24" />,
  };
  
  const buttonText = {
    idle: "SOS",
    counting: "SOS",
    sending: "Sending",
    triggered: "Sent",
  };

  return (
    <>
      <div className="flex flex-col items-center gap-4">
        <Button
          onClick={startCountdown}
          disabled={sosState !== "idle"}
          className={cn(
            "relative w-64 h-64 rounded-full shadow-2xl transition-all duration-300",
            "flex flex-col items-center justify-center gap-2",
            "text-primary-foreground text-4xl font-bold",
            sosState === "idle" && "bg-destructive hover:bg-destructive/90 animate-pulse",
            sosState === "counting" && "bg-destructive",
            sosState === "sending" && "bg-yellow-500",
            sosState === "triggered" && "bg-green-600"
          )}
        >
          {buttonContent[sosState]}
          <span>{buttonText[sosState]}</span>
        </Button>
      </div>

      <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Activating Emergency SOS</AlertDialogTitle>
            <AlertDialogDescription>
              An emergency alert with your live location will be sent to your
              contacts in...
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex items-center justify-center py-8">
            <div className="text-8xl font-bold text-destructive">
              {countdown}
            </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={cancelCountdown}>
              Cancel Alert
            </AlertDialogCancel>
            <AlertDialogAction onClick={triggerSos} className="bg-destructive hover:bg-destructive/90">
                Send Now
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
