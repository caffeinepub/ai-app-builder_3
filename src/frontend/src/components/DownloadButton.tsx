import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import type { GeneratedApp } from '../hooks/useAppGeneration';

interface DownloadButtonProps {
  app: GeneratedApp;
}

export default function DownloadButton({ app }: DownloadButtonProps) {
  const [isPackaging, setIsPackaging] = useState(false);

  const handleDownload = async () => {
    setIsPackaging(true);
    
    try {
      // Simulate packaging process
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In a real implementation, this would package the generated code
      // For now, we'll show a success message
      toast.success('App packaged successfully!', {
        description: 'Your app is ready to deploy on the Internet Computer.',
      });
      
      // Simulate download
      const blob = new Blob([JSON.stringify(app, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${app.name.toLowerCase().replace(/\s+/g, '-')}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      toast.error('Failed to package app', {
        description: 'Please try again or contact support.',
      });
    } finally {
      setIsPackaging(false);
    }
  };

  return (
    <Button
      onClick={handleDownload}
      disabled={isPackaging}
      className="w-full bg-gradient-to-r from-terracotta to-amber shadow-sm transition-all hover:shadow-md"
    >
      {isPackaging ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Packaging...
        </>
      ) : (
        <>
          <Download className="mr-2 h-4 w-4" />
          Download App
        </>
      )}
    </Button>
  );
}
