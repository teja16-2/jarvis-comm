import { useEffect } from "react";
import jarvisLogo from "@/assets/jarvis-logo.png";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'elevenlabs-convai': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & {
        'agent-id': string;
      }, HTMLElement>;
    }
  }
}

const Index = () => {

  useEffect(() => {
    // Add custom styling to the ElevenLabs widget
    const style = document.createElement('style');
    style.textContent = `
      elevenlabs-convai {
        --width: 80px;
        --height: 80px;
        --background-color: hsl(189, 94%, 55%);
        --background-color-hover: hsl(189, 94%, 65%);
        --text-color: hsl(222, 47%, 5%);
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-6 pb-8">
      {/* Header */}
      <div className="w-full max-w-4xl text-center pt-8">
        <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
          Jarvis
        </h1>
        <p className="text-muted-foreground text-sm">AI Voice Assistant</p>
      </div>

      {/* Main Content */}
      <div className="flex-1 w-full max-w-4xl flex items-center justify-center">
        <div className="text-center space-y-6">
          {/* Logo */}
          <div className="flex justify-center mb-8 animate-pulse-glow">
            <img 
              src={jarvisLogo} 
              alt="Jarvis AI Logo" 
              className="w-48 h-48 object-contain drop-shadow-[0_0_40px_rgba(34,211,238,0.6)]"
            />
          </div>
          
          <p className="text-muted-foreground text-lg mb-8">
            Click the button below to start speaking with Jarvis
          </p>
          
          {/* ElevenLabs Conversational AI Widget */}
          <div className="flex justify-center">
            <div className="glow-strong rounded-full p-1">
              <elevenlabs-convai agent-id="agent_9901k77agcqnfj1twkt5v8ga86qy"></elevenlabs-convai>
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground mt-4">
            Powered by ElevenLabs Conversational AI
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
