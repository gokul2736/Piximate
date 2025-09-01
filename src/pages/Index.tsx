import React, { useState } from 'react';
import { MeasurementCanvas, MeasurementData } from '@/components/MeasurementCanvas';
import { MeasurementSidebar } from '@/components/MeasurementSidebar';

const Index = () => {
  const [measurements, setMeasurements] = useState<MeasurementData[]>([]);

  const handleClearAll = () => {
    setMeasurements([]);
  };

  return (
    <div className="min-h-screen bg-background relative">
      <MeasurementCanvas 
        measurements={measurements}
        onMeasurementsChange={setMeasurements}
      />
      <MeasurementSidebar 
        measurements={measurements}
        onClearAll={handleClearAll}
      />
    </div>
  );
};

export default Index;
