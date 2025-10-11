import { Mic, MicOff } from "lucide-react";
import { Button } from "./ui/button";

interface VoiceButtonProps {
  isRecording: boolean;
  onStartRecording: () => void;
  onStopRecording: () => void;
}

export const VoiceButton = ({ isRecording, onStartRecording, onStopRecording }: VoiceButtonProps) => {
  return (
    <div className="relative">
      <Button
        onClick={isRecording ? onStopRecording : onStartRecording}
        size="lg"
        className={`
          relative h-24 w-24 rounded-full transition-all duration-300
          ${isRecording 
            ? 'bg-destructive hover:bg-destructive/90 animate-pulse-glow' 
            : 'bg-primary hover:bg-primary-glow glow'
          }
        `}
      >
        {isRecording ? (
          <MicOff className="h-10 w-10" />
        ) : (
          <Mic className="h-10 w-10" />
        )}
      </Button>
      
      {isRecording && (
        <div className="absolute -inset-4 flex items-center justify-around">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="w-1 bg-primary rounded-full animate-wave"
              style={{
                height: '20px',
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};
