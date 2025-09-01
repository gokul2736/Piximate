import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { MeasurementCanvas, MeasurementData } from '@/components/MeasurementCanvas';
import { MeasurementSidebar } from '@/components/MeasurementSidebar';

const Index = () => {
  const [measurements, setMeasurements] = useState<MeasurementData[]>([]);

  const handleClearAll = () => {
    setMeasurements([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="flex-1 flex">
        <MeasurementCanvas 
          measurements={measurements}
          onMeasurementsChange={setMeasurements}
        />
        <MeasurementSidebar 
          measurements={measurements}
          onClearAll={handleClearAll}
        />
      </div>
    </div>
  );
};

export default Index;
