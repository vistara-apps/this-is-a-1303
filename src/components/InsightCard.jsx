import React from 'react';
import { AlertTriangle, Lightbulb, TrendingUp, CheckCircle } from 'lucide-react';

const InsightCard = ({ 
  type = 'withRecommendations',
  title,
  description,
  recommendations = [],
  confidenceScore,
  impactScore,
  onAccept,
  onReject,
  className = ''
}) => {
  const getIcon = () => {
    if (type === 'anomalyAlert') return <AlertTriangle className="h-5 w-5 text-orange-500" />;
    return <Lightbulb className="h-5 w-5 text-accent" />;
  };

  const getHeaderColor = () => {
    if (type === 'anomalyAlert') return 'border-l-orange-500';
    return 'border-l-accent';
  };

  return (
    <div className={`card p-lg border-l-4 ${getHeaderColor()} ${className}`}>
      <div className="flex items-start justify-between mb-md">
        <div className="flex items-center space-x-sm">
          {getIcon()}
          <h3 className="font-semibold text-text-primary">{title}</h3>
        </div>
        
        <div className="flex space-x-md text-xs">
          <span className="bg-blue-100 text-blue-800 px-sm py-xs rounded">
            Confidence: {confidenceScore}%
          </span>
          <span className="bg-green-100 text-green-800 px-sm py-xs rounded">
            Impact: {impactScore}%
          </span>
        </div>
      </div>

      <p className="text-text-secondary mb-lg">{description}</p>

      {recommendations.length > 0 && (
        <div className="mb-lg">
          <h4 className="font-medium text-text-primary mb-sm">Recommendations:</h4>
          <ul className="space-y-sm">
            {recommendations.map((rec, index) => (
              <li key={index} className="flex items-start space-x-sm">
                <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-text-secondary">{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex space-x-sm">
        <button onClick={onAccept} className="btn-primary text-sm">
          Accept Recommendation
        </button>
        <button onClick={onReject} className="btn-secondary text-sm">
          Dismiss
        </button>
      </div>
    </div>
  );
};

export default InsightCard;