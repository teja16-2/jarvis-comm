import { User, Bot } from "lucide-react";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
}

export const ChatMessage = ({ role, content }: ChatMessageProps) => {
  const isUser = role === "user";
  
  return (
    <div
      className={`flex items-start gap-4 animate-fade-in ${
        isUser ? "flex-row-reverse" : ""
      }`}
    >
      <div
        className={`
          flex h-10 w-10 shrink-0 items-center justify-center rounded-full
          ${isUser 
            ? 'bg-secondary' 
            : 'bg-primary/20 glow'
          }
        `}
      >
        {isUser ? (
          <User className="h-5 w-5 text-foreground" />
        ) : (
          <Bot className="h-5 w-5 text-primary" />
        )}
      </div>
      
      <div
        className={`
          rounded-2xl px-6 py-4 max-w-[80%] shadow-card
          ${isUser 
            ? 'bg-secondary' 
            : 'bg-card border border-primary/20'
          }
        `}
      >
        <p className="text-sm leading-relaxed text-foreground">{content}</p>
      </div>
    </div>
  );
};
