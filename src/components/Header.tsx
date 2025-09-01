import React from 'react';
import { Button } from '@/components/ui/button';
import { Ruler, Info } from 'lucide-react';

export const Header = () => {
  return (
    <header className="bg-card/50 backdrop-blur-sm border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
              <Ruler size={16} className="text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Position Finder</h1>
              <p className="text-sm text-muted-foreground">Visual measurement tool for web elements</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
            <Info size={16} />
            <span>Drag to create • Move & resize boxes</span>
          </div>
          <Button variant="outline" size="sm">
            Help
          </Button>
        </div>
      </div>
    </header>
  );
};