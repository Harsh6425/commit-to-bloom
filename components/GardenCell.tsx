import React from 'react';
import { DayData } from '../types';

interface Props {
  data: DayData;
  index: number;
}

const GardenCell: React.FC<Props> = ({ data, index }) => {
  // Staggered animation delay based on index
  const style = { animationDelay: `${index * 0.03}s` };

  let icon = '';
  let colorClass = '';
  let shadowClass = '';

  switch (data.growthStage) {
    case 'soil':
      icon = '';
      colorClass = 'bg-[#8B4513]/20 border-[#8B4513]/30'; // Brown tint
      shadowClass = 'shadow-inner';
      break;
    case 'seedling':
      icon = '🌱';
      colorClass = 'bg-spring-green/40 border-spring-green';
      shadowClass = 'shadow-md shadow-spring-green/20';
      break;
    case 'plant':
      icon = '🌿';
      colorClass = 'bg-fresh-mint/50 border-forest-green/30';
      shadowClass = 'shadow-lg shadow-fresh-mint/30';
      break;
    case 'flower':
      icon = '🌸';
      colorClass = 'bg-cherry-blossom/40 border-petal-pink/40';
      shadowClass = 'shadow-lg shadow-petal-pink/30';
      break;
    case 'tree':
      icon = '🌳';
      colorClass = 'bg-gradient-to-br from-spring-green/40 to-forest-green/20 border-forest-green/40';
      shadowClass = 'shadow-xl shadow-forest-green/20';
      break;
  }

  return (
    <div 
      className={`group relative flex items-center justify-center w-full aspect-square rounded-xl border transition-all duration-300 hover:scale-110 animate-fade-in ${colorClass} ${shadowClass}`}
      style={style}
    >
      {/* Icon with Sway Animation */}
      <span className={`text-2xl md:text-3xl select-none ${data.growthStage !== 'soil' ? 'animate-sway' : ''}`}>
        {icon}
      </span>
      
      {/* Soil circle for empty days */}
      {data.growthStage === 'soil' && (
        <div className="w-3 h-3 rounded-full bg-[#8B4513]/30" />
      )}

      {/* Tooltip */}
      <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
        <div className="bg-white/90 backdrop-blur text-forest-green text-xs font-semibold py-1 px-3 rounded-full shadow-lg border border-cherry-blossom whitespace-nowrap">
          {data.date}: {data.commits} commits
        </div>
      </div>
    </div>
  );
};

export default GardenCell;