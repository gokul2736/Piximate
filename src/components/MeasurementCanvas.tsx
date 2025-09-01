import React, { useState, useRef, useCallback, useEffect } from 'react';
import { MeasurementBox } from './MeasurementBox';
import { cn } from '@/lib/utils';

export interface MeasurementData {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

interface MeasurementCanvasProps {
  measurements: MeasurementData[];
  onMeasurementsChange: (measurements: MeasurementData[]) => void;
}

const colors = ['cyan', 'purple', 'green', 'orange'];

export const MeasurementCanvas = ({ measurements, onMeasurementsChange }: MeasurementCanvasProps) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [startPoint, setStartPoint] = useState({ x: 0, y: 0 });
  const [currentBox, setCurrentBox] = useState<MeasurementData | null>(null);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const canvasRef = useRef<HTMLDivElement>(null);

  // Update canvas size on resize and mount
  useEffect(() => {
    const updateCanvasSize = () => {
      if (canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        setCanvasSize({ width: rect.width, height: rect.height });
      }
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);
    return () => window.removeEventListener('resize', updateCanvasSize);
  }, []);

  const getRelativePosition = useCallback((e: React.MouseEvent) => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    const pos = getRelativePosition(e);
    setIsDrawing(true);
    setStartPoint(pos);
    
    const newId = `measurement-${Date.now()}`;
    const color = colors[measurements.length % colors.length];
    
    const newBox: MeasurementData = {
      id: newId,
      x: pos.x,
      y: pos.y,
      width: 0,
      height: 0,
      color
    };
    
    setCurrentBox(newBox);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDrawing || !currentBox) return;
    
    const pos = getRelativePosition(e);
    const width = Math.abs(pos.x - startPoint.x);
    const height = Math.abs(pos.y - startPoint.y);
    const x = Math.min(pos.x, startPoint.x);
    const y = Math.min(pos.y, startPoint.y);
    
    setCurrentBox({
      ...currentBox,
      x,
      y,
      width,
      height
    });
  };

  const handleMouseUp = () => {
    if (!isDrawing || !currentBox) return;
    
    if (currentBox.width > 10 && currentBox.height > 10) {
      onMeasurementsChange([...measurements, currentBox]);
    }
    
    setIsDrawing(false);
    setCurrentBox(null);
  };

  const updateMeasurement = (id: string, updates: Partial<MeasurementData>) => {
    onMeasurementsChange(
      measurements.map(m => m.id === id ? { ...m, ...updates } : m)
    );
  };

  const deleteMeasurement = (id: string) => {
    onMeasurementsChange(measurements.filter(m => m.id !== id));
  };

  return (
    <div className="flex-1 relative overflow-hidden">
      {/* Screen info overlay */}
      <div className="absolute top-4 left-4 z-10 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-3 text-sm font-mono">
        <div className="text-muted-foreground">Screen Size:</div>
        <div className="font-medium">
          {window.innerWidth} × {window.innerHeight}px
        </div>
        <div className="text-muted-foreground mt-1">Canvas Size:</div>
        <div className="font-medium">
          {Math.round(canvasSize.width)} × {Math.round(canvasSize.height)}px
        </div>
      </div>

      <div 
        ref={canvasRef}
        className={cn(
          "w-full h-screen relative cursor-crosshair",
          "grid-background",
          "select-none"
        )}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ minHeight: '100vh', minWidth: '100vw' }}
      >
        {/* Existing measurements */}
        {measurements.map(measurement => (
          <MeasurementBox
            key={measurement.id}
            measurement={measurement}
            onUpdate={(updates) => updateMeasurement(measurement.id, updates)}
            onDelete={() => deleteMeasurement(measurement.id)}
          />
        ))}
        
        {/* Current drawing box */}
        {currentBox && (
          <div
            className={cn("measurement-box", currentBox.color)}
            style={{
              left: currentBox.x,
              top: currentBox.y,
              width: currentBox.width,
              height: currentBox.height,
            }}
          />
        )}
        
        {/* Instructions overlay */}
        {measurements.length === 0 && !isDrawing && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-card/80 backdrop-blur-sm border border-border rounded-lg p-8 text-center">
              <h3 className="text-xl font-semibold mb-2">Start Measuring</h3>
              <p className="text-muted-foreground">
                Click and drag to create measurement boxes
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
