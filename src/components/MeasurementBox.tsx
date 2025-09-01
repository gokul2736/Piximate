import React, { useState, useRef, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { MeasurementData } from './MeasurementCanvas';
import { X } from 'lucide-react';

interface MeasurementBoxProps {
  measurement: MeasurementData;
  onUpdate: (updates: Partial<MeasurementData>) => void;
  onDelete: () => void;
}

export const MeasurementBox = ({ measurement, onUpdate, onDelete }: MeasurementBoxProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const boxRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDragging(true);
    setDragStart({
      x: e.clientX - measurement.x,
      y: e.clientY - measurement.y,
    });
  }, [measurement.x, measurement.y]);

  const handleResizeStart = useCallback((e: React.MouseEvent, corner: string) => {
    e.stopPropagation();
    setIsResizing(true);
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: measurement.width,
      height: measurement.height,
    });
  }, [measurement.width, measurement.height]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) {
      const newX = e.clientX - dragStart.x;
      const newY = e.clientY - dragStart.y;
      onUpdate({ x: Math.max(0, newX), y: Math.max(0, newY) });
    } else if (isResizing) {
      const deltaX = e.clientX - resizeStart.x;
      const deltaY = e.clientY - resizeStart.y;
      const newWidth = Math.max(20, resizeStart.width + deltaX);
      const newHeight = Math.max(20, resizeStart.height + deltaY);
      onUpdate({ width: newWidth, height: newHeight });
    }
  }, [isDragging, isResizing, dragStart, resizeStart, onUpdate]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setIsResizing(false);
  }, []);

  // Add event listeners
  React.useEffect(() => {
    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isResizing, handleMouseMove, handleMouseUp]);

  return (
    <>
      <div
        ref={boxRef}
        className={cn("measurement-box", measurement.color)}
        style={{
          left: measurement.x,
          top: measurement.y,
          width: measurement.width,
          height: measurement.height,
        }}
        onMouseDown={handleMouseDown}
      >
        {/* Delete button */}
        <button
          className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center text-xs hover:scale-110 transition-transform"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
        >
          <X size={12} />
        </button>

        {/* Resize handles */}
        <div
          className="resize-handle se"
          onMouseDown={(e) => handleResizeStart(e, 'se')}
        />
      </div>

      {/* Coordinate labels */}
      <div
        className="coordinate-label"
        style={{
          left: measurement.x,
          top: measurement.y - 25,
        }}
      >
        {Math.round(measurement.x)}, {Math.round(measurement.y)}
      </div>
      
      <div
        className="coordinate-label"
        style={{
          left: measurement.x + measurement.width + 5,
          top: measurement.y + measurement.height / 2 - 10,
        }}
      >
        {Math.round(measurement.width)}×{Math.round(measurement.height)}
      </div>
    </>
  );
};