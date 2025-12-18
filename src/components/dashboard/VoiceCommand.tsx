"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { activateSosWithVoiceCommand } from "@/ai/flows/voice-command-sos";

export function VoiceCommand() {
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isAvailable, setIsAvailable] = useState(false);
  const recognitionRef = useRef<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      setIsAvailable(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onresult = async (event: any) => {
        const command = event.results[0][0].transcript;
        console.log("Voice command received:", command);
        setIsProcessing(true);
        try {
          const result = await activateSosWithVoiceCommand({ voiceCommand: command });
          toast({
            title: result.sosActivated ? "SOS Activated by Voice" : "Voice Command Failed",
            description: result.message,
            variant: result.sosActivated ? "destructive" : "default",
          });
        } catch (error) {
          console.error("AI flow error:", error);
          toast({
            title: "Error",
            description: "Could not process voice command.",
            variant: "destructive",
          });
        } finally {
            setIsProcessing(false);
        }
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        if (event.error !== 'no-speech') {
          toast({
            title: "Voice Recognition Error",
            description: `Error: ${event.error}. Please try again.`,
            variant: "destructive",
          });
        }
        setIsListening(false);
        setIsProcessing(false);
      };

      recognitionRef.current = recognition;
    } else {
      console.warn("Speech Recognition API not supported in this browser.");
    }
  }, [toast]);

  const toggleListening = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  if (!isAvailable) {
    return (
      <p className="text-sm text-center text-muted-foreground">
        Voice command is not supported on this browser. Try Chrome or Edge.
      </p>
    );
  }

  return (
    <div className="flex items-center justify-between">
      <p className="text-sm text-muted-foreground">
        {isListening ? "Listening..." : "Tap the mic and say your keyword."}
      </p>
      <Button
        variant={isListening ? "destructive" : "outline"}
        size="icon"
        onClick={toggleListening}
        disabled={isProcessing}
      >
        {isProcessing ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : isListening ? (
          <MicOff className="h-5 w-5" />
        ) : (
          <Mic className="h-5 w-5" />
        )}
        <span className="sr-only">Toggle Voice Command</span>
      </Button>
    </div>
  );
}
