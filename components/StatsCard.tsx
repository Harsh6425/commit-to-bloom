import React, { ReactNode } from 'react';

interface Props {
  title: string;
  value: string | number;
  icon: ReactNode;
  delay?: number;
}

const StatsCard: React.FC<Props> = ({ title, value, icon, delay = 0 }) => {
  return (
    <div 
      className="bg-white/40 backdrop-blur-md border border-white/60 rounded-2xl p-6 shadow-xl animate-fade-in flex flex-col items-center justify-center text-center transform hover:-translate-y-1 transition-transform duration-300"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="mb-2 text-petal-pink text-3xl">
        {icon}
      </div>
      <div className="text-3xl font-bold text-forest-green mb-1">
        {value}
      </div>
      <div className="text-sm font-medium text-forest-green/70 uppercase tracking-wide">
        {title}
      </div>
    </div>
  );
};

export default StatsCard;