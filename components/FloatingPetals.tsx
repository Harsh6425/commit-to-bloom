import React, { useEffect, useState } from 'react';

const FloatingPetals: React.FC = () => {
  const [petals, setPetals] = useState<number[]>([]);

  useEffect(() => {
    // Generate static IDs for petals to preserve React keys
    setPetals(Array.from({ length: 20 }, (_, i) => i));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {petals.map((i) => {
        const left = Math.random() * 100;
        const animationDelay = Math.random() * 5;
        const duration = 6 + Math.random() * 4;
        const size = 10 + Math.random() * 15;

        return (
          <div
            key={i}
            className="absolute animate-float opacity-0"
            style={{
              left: `${left}%`,
              top: '-20px',
              animationDelay: `${animationDelay}s`,
              animationDuration: `${duration}s`,
              fontSize: `${size}px`,
            }}
          >
            🌸
          </div>
        );
      })}
    </div>
  );
};

export default FloatingPetals;