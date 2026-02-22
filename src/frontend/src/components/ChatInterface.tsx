import { useEffect, useRef, memo } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import LoadingIndicator from './LoadingIndicator';
import { useChat } from '../hooks/useChat';

interface ChatInterfaceProps {
  onGenerationComplete?: () => void;
  isGenerating?: boolean;
}

function ChatInterface({ onGenerationComplete, isGenerating }: ChatInterfaceProps) {
  const { messages, sendMessage, isLoading } = useChat();
  const scrollRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (content: string) => {
    sendMessage(content);
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      {/* Geometric pattern accent */}
      <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-terracotta via-amber to-sage opacity-60" />
      
      {/* Messages area */}
      <ScrollArea className="flex-1 px-4 py-6">
        <div className="mx-auto max-w-3xl space-y-6" ref={scrollRef}>
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-terracotta/20 to-amber/20 shadow-lg">
                <img 
                  src="/assets/generated/ai-chat-icon.dim_128x128.png" 
                  alt="AI Assistant"
                  className="h-12 w-12"
                />
              </div>
              <h2 className="mb-2 text-2xl font-bold">Welcome to AI App Builder</h2>
              <p className="mb-8 max-w-md text-muted-foreground">
                Describe the app you want to build in natural language, and I'll generate a full-stack application for you—faster than ever.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  onClick={() => handleSendMessage("Create a todo list app with categories")}
                  className="rounded-lg border border-border bg-card px-4 py-3 text-left text-sm transition-all hover:border-terracotta hover:bg-accent"
                >
                  <div className="font-medium">📝 Todo List</div>
                  <div className="text-xs text-muted-foreground">With categories and filters</div>
                </button>
                <button
                  onClick={() => handleSendMessage("Build a dashboard for tracking expenses")}
                  className="rounded-lg border border-border bg-card px-4 py-3 text-left text-sm transition-all hover:border-amber hover:bg-accent"
                >
                  <div className="font-medium">📊 Dashboard</div>
                  <div className="text-xs text-muted-foreground">Track expenses visually</div>
                </button>
                <button
                  onClick={() => handleSendMessage("Create a simple memory card game")}
                  className="rounded-lg border border-border bg-card px-4 py-3 text-left text-sm transition-all hover:border-sage hover:bg-accent"
                >
                  <div className="font-medium">🎮 Game</div>
                  <div className="text-xs text-muted-foreground">Memory card matching</div>
                </button>
                <button
                  onClick={() => handleSendMessage("Build a contact form with validation")}
                  className="rounded-lg border border-border bg-card px-4 py-3 text-left text-sm transition-all hover:border-terracotta hover:bg-accent"
                >
                  <div className="font-medium">📋 Form</div>
                  <div className="text-xs text-muted-foreground">With validation rules</div>
                </button>
              </div>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <MemoizedChatMessage key={message.id} message={message} />
              ))}
              {isLoading && (
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-terracotta/20 to-amber/20">
                    <img 
                      src="/assets/generated/ai-chat-icon.dim_128x128.png" 
                      alt="AI"
                      className="h-5 w-5"
                    />
                  </div>
                  <LoadingIndicator />
                </div>
              )}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Input area */}
      <div className="border-t border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="mx-auto max-w-3xl px-4 py-4">
          <ChatInput 
            onSend={handleSendMessage} 
            disabled={isLoading || isGenerating}
            placeholder={isGenerating ? "Generating your app..." : "Describe the app you want to build..."}
          />
        </div>
      </div>
    </div>
  );
}

const MemoizedChatMessage = memo(ChatMessage);

export default ChatInterface;
