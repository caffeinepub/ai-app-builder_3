import { useState, useCallback } from 'react';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (content: string) => {
    // Add user message immediately (optimistic update)
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Simulate AI response with realistic delay
      await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));

      // Generate contextual response based on user input
      const assistantContent = generateResponse(content, messages.length);

      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: assistantContent,
        timestamp: Date.now(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [messages.length]);

  return {
    messages,
    sendMessage,
    isLoading,
  };
}

function generateResponse(userInput: string, messageCount: number): string {
  const input = userInput.toLowerCase();

  // First message - clarifying questions
  if (messageCount === 0) {
    if (input.includes('todo') || input.includes('task')) {
      return "Great! I'll help you build a todo list app. A few quick questions:\n\n1. Do you want categories or tags for organizing tasks?\n2. Should users be able to set due dates and priorities?\n3. Do you need user authentication, or should it work for a single user?\n\nLet me know your preferences, or I can proceed with sensible defaults!";
    }
    if (input.includes('dashboard') || input.includes('expense') || input.includes('track')) {
      return "Perfect! I'll create a dashboard for tracking expenses. To make it exactly what you need:\n\n1. What categories of expenses do you want to track? (e.g., food, transport, entertainment)\n2. Do you want charts and visualizations?\n3. Should it support multiple currencies?\n\nFeel free to specify, or I can build it with common features!";
    }
    if (input.includes('game') || input.includes('memory')) {
      return "Awesome! A memory card game sounds fun. Let me clarify:\n\n1. How many cards should the game have? (e.g., 12, 16, 20)\n2. What theme would you like? (animals, emojis, colors, custom images)\n3. Do you want a timer and score tracking?\n\nI can start building with default settings if you prefer!";
    }
    if (input.includes('form') || input.includes('contact')) {
      return "I'll build a contact form with validation for you. Quick questions:\n\n1. What fields do you need? (name, email, phone, message, etc.)\n2. Should it send emails or store submissions in a database?\n3. Do you need CAPTCHA or spam protection?\n\nLet me know, or I'll create a standard contact form!";
    }
    return "I'd love to help you build that app! To create exactly what you need, could you tell me a bit more about:\n\n1. The main features you want\n2. Who will use this app\n3. Any specific design preferences\n\nOr just say 'build it' and I'll create something great with sensible defaults!";
  }

  // Second message - confirmation and generation
  if (messageCount === 2) {
    return "Perfect! I have everything I need. I'm now generating your full-stack application with:\n\n✓ Motoko backend with data persistence\n✓ React frontend with TypeScript\n✓ Tailwind CSS for styling\n✓ Responsive design for all devices\n✓ Clean, maintainable code\n\nThis will take just a moment... 🚀";
  }

  // Default responses for continued conversation
  const responses = [
    "Got it! I'll incorporate that into the app design.",
    "Excellent choice! That will make the app much better.",
    "Perfect! I'll make sure to include that feature.",
    "Great idea! I'll add that to the implementation.",
  ];

  return responses[Math.floor(Math.random() * responses.length)];
}
