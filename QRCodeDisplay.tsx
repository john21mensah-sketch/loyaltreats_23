
import React, { useRef, useEffect } from 'react';

// This component relies on the QRCode library being loaded globally via a script tag in index.html
declare var QRCode: any;

interface QRCodeDisplayProps {
  value: string;
  id: string;
}

export const QRCodeDisplay: React.FC<QRCodeDisplayProps> = ({ value, id }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current && value) {
        QRCode.toCanvas(canvasRef.current, value, { 
            width: 192,
            margin: 2,
            color: {
                dark: '#FFFFFF', // White dots
                light: '#00000000' // Transparent background
            }
        }, function (error: Error | null) {
            if (error) console.error(error);
        });
    }
  }, [value]);

  return (
    <div className="bg-slate-700/50 p-4 rounded-lg inline-block border border-slate-600">
        <canvas id={id} ref={canvasRef} className="w-48 h-48" />
    </div>
  );
};
