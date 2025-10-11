import { useState, useEffect } from "react";
import { VoiceButton } from "@/components/VoiceButton";
import { ChatMessage } from "@/components/ChatMessage";
import { useVoiceRecorder } from "@/hooks/useVoiceRecorder";
import { toast } from "@/hooks/use-toast";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const Index = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello, I'm Jarvis. How may I assist you today?",
    },
  ]);
  const { isRecording, audioBlob, startRecording, stopRecording, setAudioBlob } = useVoiceRecorder();

  useEffect(() => {
    if (audioBlob) {
      handleAudioProcessing(audioBlob);
    }
  }, [audioBlob]);

  const handleAudioProcessing = async (blob: Blob) => {
    try {
      // Convert blob to base64 for transmission
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = async () => {
        const base64Audio = reader.result as string;
        
        // Simulate transcription (replace with actual ElevenLabs API call)
        const transcription = "This is a simulated transcription of your voice input.";
        
        // Add user message
        setMessages((prev) => [
          ...prev,
          { role: "user", content: transcription },
        ]);

        // Send to webhook (replace with your actual webhook URL)
        try {
          const webhookResponse = await fetch("YOUR_WEBHOOK_URL", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              transcription,
              audio: base64Audio,
            }),
          });

          if (webhookResponse.ok) {
            const data = await webhookResponse.json();
            
            // Add Jarvis response
            setMessages((prev) => [
              ...prev,
              { role: "assistant", content: data.response || "I understand." },
            ]);
          } else {
            throw new Error("Webhook request failed");
          }
        } catch (error) {
          console.error("Webhook error:", error);
          
          // Fallback response for demo
          setMessages((prev) => [
            ...prev,
            { 
              role: "assistant", 
              content: "I've received your message. Please configure the webhook URL to enable full functionality." 
            },
          ]);
        }
      };

      setAudioBlob(null);
    } catch (error) {
      console.error("Error processing audio:", error);
      toast({
        title: "Processing failed",
        description: "Could not process your voice input",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-6 pb-8">
      {/* Header */}
      <div className="w-full max-w-4xl text-center pt-8">
        <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
          Jarvis
        </h1>
        <p className="text-muted-foreground text-sm">AI Voice Assistant</p>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 w-full max-w-4xl overflow-y-auto my-8 space-y-6 px-4">
        {messages.map((message, index) => (
          <ChatMessage
            key={index}
            role={message.role}
            content={message.content}
          />
        ))}
      </div>

      {/* Voice Button */}
      <div className="w-full max-w-4xl flex flex-col items-center gap-4">
        <VoiceButton
          isRecording={isRecording}
          onStartRecording={startRecording}
          onStopRecording={stopRecording}
        />
        <p className="text-sm text-muted-foreground">
          {isRecording ? "Recording... Click to stop" : "Click to speak"}
        </p>
      </div>
    </div>
  );
};

export default Index;
