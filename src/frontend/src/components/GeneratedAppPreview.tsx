import { X, Download, FileCode, Layers, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import DownloadButton from './DownloadButton';
import type { GeneratedApp } from '../hooks/useAppGeneration';

interface GeneratedAppPreviewProps {
  app: GeneratedApp;
  onClose: () => void;
}

export default function GeneratedAppPreview({ app, onClose }: GeneratedAppPreviewProps) {
  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col bg-muted/30">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/50 bg-background/80 px-4 py-3 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-terracotta/20 to-amber/20">
            <Zap className="h-4 w-4 text-terracotta" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Generated App</h3>
            <p className="text-xs text-muted-foreground">Ready to download</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="h-8 w-8"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1">
        <div className="space-y-6 p-4">
          {/* App info */}
          <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
            <h4 className="mb-2 font-semibold">{app.name}</h4>
            <p className="mb-4 text-sm text-muted-foreground">{app.description}</p>
            
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="gap-1">
                <FileCode className="h-3 w-3" />
                Motoko Backend
              </Badge>
              <Badge variant="secondary" className="gap-1">
                <Layers className="h-3 w-3" />
                React Frontend
              </Badge>
              <Badge variant="outline">TypeScript</Badge>
              <Badge variant="outline">Tailwind CSS</Badge>
            </div>
          </div>

          {/* Tech stack */}
          <div>
            <h4 className="mb-3 text-sm font-semibold">Tech Stack</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-sm">
                <span className="text-muted-foreground">Backend</span>
                <span className="font-medium">Motoko</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-sm">
                <span className="text-muted-foreground">Frontend</span>
                <span className="font-medium">React + TypeScript</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-sm">
                <span className="text-muted-foreground">Styling</span>
                <span className="font-medium">Tailwind CSS</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-sm">
                <span className="text-muted-foreground">Platform</span>
                <span className="font-medium">Internet Computer</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* File structure */}
          <div>
            <h4 className="mb-3 text-sm font-semibold">File Structure</h4>
            <div className="space-y-1 rounded-lg border border-border bg-card p-3 font-mono text-xs">
              {app.files.map((file, index) => (
                <div key={index} className="flex items-center gap-2 text-muted-foreground">
                  <FileCode className="h-3 w-3 shrink-0" />
                  <span className="truncate">{file}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          {app.features && app.features.length > 0 && (
            <div>
              <h4 className="mb-3 text-sm font-semibold">Features</h4>
              <ul className="space-y-2">
                {app.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <div className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Download button */}
      <div className="border-t border-border/50 bg-background/80 p-4 backdrop-blur-sm">
        <DownloadButton app={app} />
      </div>
    </div>
  );
}
