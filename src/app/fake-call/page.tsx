"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import * as Tone from "tone";
import { Button } from "@/components/ui/button";
import { Phone, PhoneOff, MicOff } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export default function FakeCallPage() {
  const router = useRouter();
  const [callState, setCallState] = useState<"ringing" | "answered">(
    "ringing"
  );
  const [callDuration, setCallDuration] = useState(0);
  const synthRef = useRef<Tone.Synth | null>(null);
  const loopRef = useRef<Tone.Loop | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const callerAvatar = PlaceHolderImages.find(
    (img) => img.id === "fake-caller-avatar"
  );

  useEffect(() => {
    // Start ringing on mount
    const playRingtone = async () => {
      await Tone.start();
      synthRef.current = new Tone.Synth().toDestination();
      loopRef.current = new Tone.Loop((time) => {
        synthRef.current?.triggerAttackRelease("A5", "8n", time);
        synthRef.current?.triggerAttackRelease("E5", "8n", time + 0.5);
      }, "2n").start(0);
      Tone.Transport.start();
    };

    playRingtone();

    return () => {
      // Cleanup on unmount
      Tone.Transport.stop();
      loopRef.current?.dispose();
      synthRef.current?.dispose();
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const stopRingtone = () => {
    Tone.Transport.stop();
    loopRef.current?.dispose();
    synthRef.current?.dispose();
  };

  const handleDecline = () => {
    stopRingtone();
    router.back();
  };

  const handleAnswer = () => {
    stopRingtone();
    setCallState("answered");
    intervalRef.current = setInterval(() => {
      setCallDuration((prev) => prev + 1);
    }, 1000);
  };
  
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  }


  return (
    <div className="fixed inset-0 z-50 bg-gray-800 text-white flex flex-col items-center justify-between p-8">
      <div className="text-center mt-16">
        <h1 className="text-4xl font-semibold">Mom</h1>
        <p className="text-lg text-gray-300">
          {callState === "ringing" ? "iPhone" : formatDuration(callDuration)}
        </p>
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
          {callerAvatar && (
            <Image
              src={callerAvatar.imageUrl}
              alt="Caller Avatar"
              fill
              style={{ objectFit: 'cover' }}
              data-ai-hint={callerAvatar.imageHint}
            />
          )}
        </div>
      </div>

      {callState === "ringing" ? (
        <div className="w-full flex justify-around items-center">
          <div className="flex flex-col items-center gap-2">
            <Button
              variant="destructive"
              size="icon"
              className="w-16 h-16 rounded-full"
              onClick={handleDecline}
            >
              <PhoneOff className="w-8 h-8" />
            </Button>
            <span className="text-sm">Decline</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Button
              size="icon"
              className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-600"
              onClick={handleAnswer}
            >
              <Phone className="w-8 h-8" />
            </Button>
            <span className="text-sm">Accept</span>
          </div>
        </div>
      ) : (
         <div className="w-full flex flex-col items-center gap-8">
            <div className="grid grid-cols-3 gap-8">
                <div className="flex flex-col items-center gap-2">
                    <Button variant="secondary" size="icon" className="w-16 h-16 rounded-full bg-white/20 hover:bg-white/30"><MicOff className="w-7 h-7"/></Button>
                    <span className="text-sm">Mute</span>
                </div>
                 <div className="flex flex-col items-center gap-2">
                    <Button variant="secondary" size="icon" className="w-16 h-16 rounded-full bg-white/20 hover:bg-white/30"><svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z"/><path d="M4.3 4.3 8 8"/><path d="M16 8l-3.7 3.7"/><path d="m8 16 3.7-3.7"/><path d="M19.7 4.3 16 8"/><path d="M4.3 19.7 8 16"/><path d="M16 16l-3.7-3.7"/></svg></Button>
                    <span className="text-sm">Keypad</span>
                </div>
                 <div className="flex flex-col items-center gap-2">
                    <Button variant="secondary" size="icon" className="w-16 h-16 rounded-full bg-white/20 hover:bg-white/30"><svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a1 1 0 0 0-1 1v2a1 1 0 0 0 2 0V2a1 1 0 0 0-1-1Z"/><path d="M12 21a1 1 0 0 0 1-1v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 1 1Z"/><path d="M4.22 4.22a1 1 0 0 0-.01 1.41l1.42 1.42a1 1 0 0 0 1.41 0 1 1 0 0 0 0-1.41l-1.42-1.42a1 1 0 0 0-1.41-.01Z"/><path d="M16.95 16.95a1 1 0 0 0-.01 1.41l1.42 1.42a1 1 0 0 0 1.41 0 1 1 0 0 0 0-1.41l-1.42-1.42a1 1 0 0 0-1.41-.01Z"/><path d="M2 12a1 1 0 0 0 1 1h2a1 1 0 0 0 0-2H3a1 1 0 0 0-1 1Z"/><path d="M19 12a1 1 0 0 0 1 1h2a1 1 0 0 0 0-2h-2a1 1 0 0 0-1 1Z"/><path d="M4.22 19.78a1 1 0 0 0 1.41-.01l1.42-1.42a1 1 0 0 0 0-1.41 1 1 0 0 0-1.41 0l-1.42 1.42a1 1 0 0 0-.01 1.41Z"/><path d="M16.95 7.05a1 1 0 0 0 1.41-.01l1.42-1.42a1 1 0 0 0 0-1.41 1 1 0 0 0-1.41 0l-1.42 1.42a1 1 0 0 0-.01 1.41Z"/></svg></Button>
                    <span className="text-sm">Speaker</span>
                </div>
            </div>
            <Button
              variant="destructive"
              size="icon"
              className="w-16 h-16 rounded-full"
              onClick={handleDecline}
            >
              <PhoneOff className="w-8 h-8" />
            </Button>
         </div>
      )}
    </div>
  );
}
