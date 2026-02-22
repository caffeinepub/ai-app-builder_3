import { useState, useEffect } from 'react';

export interface GeneratedApp {
  name: string;
  description: string;
  files: string[];
  features: string[];
  techStack: {
    backend: string;
    frontend: string;
    styling: string;
  };
}

export function useAppGeneration() {
  const [generatedApp, setGeneratedApp] = useState<GeneratedApp | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Simulate app generation after a few messages
  useEffect(() => {
    // This would be triggered by the chat logic in a real implementation
    // For now, we'll simulate it after a delay
    const timer = setTimeout(() => {
      if (!generatedApp) {
        simulateGeneration();
      }
    }, 15000); // Simulate generation after 15 seconds

    return () => clearTimeout(timer);
  }, [generatedApp]);

  const simulateGeneration = async () => {
    setIsGenerating(true);

    // Simulate generation time
    await new Promise(resolve => setTimeout(resolve, 3000));

    const app: GeneratedApp = {
      name: 'Task Manager Pro',
      description: 'A full-featured todo list application with categories, priorities, and due dates.',
      files: [
        'backend/main.mo',
        'backend/types.mo',
        'frontend/src/App.tsx',
        'frontend/src/components/TaskList.tsx',
        'frontend/src/components/TaskForm.tsx',
        'frontend/src/components/CategoryFilter.tsx',
        'frontend/src/hooks/useTasks.ts',
        'frontend/src/index.css',
        'frontend/tailwind.config.js',
      ],
      features: [
        'Create, edit, and delete tasks',
        'Organize tasks by categories',
        'Set priorities and due dates',
        'Filter and search functionality',
        'Responsive design for mobile and desktop',
        'Data persistence on Internet Computer',
        'Dark mode support',
      ],
      techStack: {
        backend: 'Motoko',
        frontend: 'React + TypeScript',
        styling: 'Tailwind CSS',
      },
    };

    setGeneratedApp(app);
    setIsGenerating(false);
  };

  return {
    generatedApp,
    isGenerating,
    triggerGeneration: simulateGeneration,
  };
}
