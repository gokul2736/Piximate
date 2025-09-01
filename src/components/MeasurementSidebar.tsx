import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MeasurementData } from './MeasurementCanvas';
import { Copy, Download, Trash2, Sun, Moon } from 'lucide-react';
import { toast } from 'sonner';
import { useTheme } from 'next-themes';

interface MeasurementSidebarProps {
  measurements: MeasurementData[];
  onClearAll: () => void;
}

export const MeasurementSidebar = ({ measurements, onClearAll }: MeasurementSidebarProps) => {
  const { theme, setTheme } = useTheme();
  
  const copyToClipboard = (data: any) => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast('Copied to clipboard!');
  };

  const exportMeasurements = () => {
    const data = {
      measurements: measurements.map(m => ({
        x: Math.round(m.x),
        y: Math.round(m.y),
        width: Math.round(m.width),
        height: Math.round(m.height),
      })),
      timestamp: new Date().toISOString(),
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'measurements.json';
    a.click();
    URL.revokeObjectURL(url);
    toast('Measurements exported!');
  };

  return (
    <div className="w-80 bg-card border-l border-border p-6 overflow-y-auto fixed right-0 top-0 h-screen z-20">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Position Finder</h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => copyToClipboard(measurements)}
            disabled={measurements.length === 0}
          >
            <Copy size={16} />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={exportMeasurements}
            disabled={measurements.length === 0}
          >
            <Download size={16} />
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={onClearAll}
            disabled={measurements.length === 0}
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </div>

      {measurements.length === 0 ? (
        <div className="text-center text-muted-foreground py-8">
          <p>No measurements yet</p>
          <p className="text-sm mt-2">Create measurement boxes on the canvas</p>
        </div>
      ) : (
        <div className="space-y-4">
          {measurements.map((measurement, index) => (
            <Card key={measurement.id} className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div 
                  className={`w-4 h-4 rounded border-2 border-${measurement.color} bg-${measurement.color}/20`}
                />
                <span className="font-medium">Box {index + 1}</span>
              </div>
              
              <div className="grid grid-cols-2 gap-3 text-sm font-mono">
                <div>
                  <span className="text-muted-foreground">Position:</span>
                  <div className="font-medium">
                    x: {Math.round(measurement.x)}px<br/>
                    y: {Math.round(measurement.y)}px
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Size:</span>
                  <div className="font-medium">
                    w: {Math.round(measurement.width)}px<br/>
                    h: {Math.round(measurement.height)}px
                  </div>
                </div>
              </div>
              
              <div className="mt-3 text-xs text-muted-foreground">
                Area: {Math.round(measurement.width * measurement.height)} px²
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                className="w-full mt-3"
                onClick={() => copyToClipboard({
                  x: Math.round(measurement.x),
                  y: Math.round(measurement.y),
                  width: Math.round(measurement.width),
                  height: Math.round(measurement.height),
                })}
              >
                <Copy size={14} className="mr-2" />
                Copy CSS
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};