import { useState } from 'react';
import ChatInterface from '../components/ChatInterface';
import GeneratedAppPreview from '../components/GeneratedAppPreview';
import { useAppGeneration } from '../hooks/useAppGeneration';

export default function ChatPage() {
  const { generatedApp, isGenerating } = useAppGeneration();
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="relative flex h-full w-full">
      {/* Hero background */}
      <div 
        className="fixed inset-0 z-0 opacity-20 dark:opacity-10"
        style={{
          backgroundImage: 'url(/assets/generated/hero-background.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      
      {/* Main content */}
      <div className="relative z-10 flex w-full flex-col lg:flex-row">
        {/* Chat interface - takes full width on mobile, 60% on desktop */}
        <div className={`flex-1 ${showPreview && generatedApp ? 'lg:w-3/5' : 'w-full'}`}>
          <ChatInterface 
            onGenerationComplete={() => setShowPreview(true)}
            isGenerating={isGenerating}
          />
        </div>

        {/* Preview panel - slides in when app is generated */}
        {showPreview && generatedApp && (
          <div className="w-full border-t border-border/50 lg:w-2/5 lg:border-l lg:border-t-0">
            <GeneratedAppPreview 
              app={generatedApp}
              onClose={() => setShowPreview(false)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
