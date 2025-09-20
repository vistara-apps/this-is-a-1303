import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const MetricCard = ({ 
  title, 
  value, 
  trend, 
  trendValue, 
  variant = 'singleValue',
  className = '' 
}) => {
  const getTrendIcon = () => {
    if (trend === 'up') return <TrendingUp className="h-4 w-4 text-green-600" />;
    if (trend === 'down') return <TrendingDown className="h-4 w-4 text-red-600" />;
    return <Minus className="h-4 w-4 text-gray-400" />;
  };

  const getTrendColor = () => {
    if (trend === 'up') return 'text-green-600';
    if (trend === 'down') return 'text-red-600';
    return 'text-gray-400';
  };

  return (
    <div className={`card p-lg ${className}`}>
      <div className="flex items-center justify-between mb-sm">
        <h3 className="text-sm font-medium text-text-secondary">{title}</h3>
        {variant === 'withTrend' && getTrendIcon()}
      </div>
      
      <div className="flex items-baseline space-x-sm">
        <span className="text-2xl font-bold text-text-primary">{value}</span>
        {variant === 'withTrend' && trendValue && (
          <span className={`text-sm font-medium ${getTrendColor()}`}>
            {trendValue}
          </span>
        )}
      </div>
    </div>
  );
};

export default MetricCard;