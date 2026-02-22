import { memo } from 'react';
import { User, Sparkles } from 'lucide-react';
import type { Message } from '../hooks/useChat';

interface ChatMessageProps {
  message: Message;
}

function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';
  
  return (
    <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
        isUser 
          ? 'bg-gradient-to-br from-sage/30 to-sage/20' 
          : 'bg-gradient-to-br from-terracotta/20 to-amber/20'
      }`}>
        {isUser ? (
          <User className="h-5 w-5 text-sage" />
        ) : (
          <img 
            src="/assets/generated/ai-chat-icon.dim_128x128.png" 
            alt="AI"
            className="h-5 w-5"
          />
        )}
      </div>

      {/* Message bubble */}
      <div className={`flex-1 space-y-1 ${isUser ? 'text-right' : ''}`}>
        <div className={`inline-block max-w-[85%] rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-gradient-to-br from-sage/20 to-sage/10 text-foreground'
            : 'bg-card text-card-foreground shadow-sm'
        }`}>
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
        </div>
        <div className={`text-xs text-muted-foreground ${isUser ? 'pr-2' : 'pl-2'}`}>
          {new Date(message.timestamp).toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </div>
      </div>
    </div>
  );
}

export default memo(ChatMessage);
