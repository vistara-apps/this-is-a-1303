import React from 'react';
import { Play, Pause, Square, CheckCircle, XCircle, Clock } from 'lucide-react';

const ExperimentRunner = ({ 
  experiment,
  variant = 'active',
  onStart,
  onPause,
  onStop,
  className = ''
}) => {
  const getStatusIcon = () => {
    switch (variant) {
      case 'active':
        return <Play className="h-4 w-4 text-green-600" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusColor = () => {
    switch (variant) {
      case 'active':
        return 'border-l-green-500';
      case 'completed':
        return 'border-l-green-500';
      case 'failed':
        return 'border-l-red-500';
      default:
        return 'border-l-gray-400';
    }
  };

  const getActionButtons = () => {
    if (variant === 'active') {
      return (
        <div className="flex space-x-sm">
          <button onClick={onPause} className="btn-secondary text-sm">
            <Pause className="h-4 w-4 mr-xs" />
            Pause
          </button>
          <button onClick={onStop} className="btn-secondary text-sm">
            <Square className="h-4 w-4 mr-xs" />
            Stop
          </button>
        </div>
      );
    }
    
    if (variant === 'completed' || variant === 'failed') {
      return null;
    }

    return (
      <button onClick={onStart} className="btn-primary text-sm">
        <Play className="h-4 w-4 mr-xs" />
        Start Experiment
      </button>
    );
  };

  return (
    <div className={`card p-lg border-l-4 ${getStatusColor()} ${className}`}>
      <div className="flex items-center justify-between mb-md">
        <div className="flex items-center space-x-sm">
          {getStatusIcon()}
          <h3 className="font-semibold text-text-primary">{experiment.name}</h3>
          <span className="text-xs bg-gray-100 text-gray-700 px-sm py-xs rounded uppercase">
            {variant}
          </span>
        </div>
      </div>

      <p className="text-text-secondary mb-md">{experiment.hypothesis}</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-md mb-lg">
        <div>
          <span className="text-xs text-text-secondary">Variants</span>
          <p className="font-medium">{experiment.variants?.length || 0}</p>
        </div>
        <div>
          <span className="text-xs text-text-secondary">Duration</span>
          <p className="font-medium">{experiment.duration || 'Not set'}</p>
        </div>
        <div>
          <span className="text-xs text-text-secondary">Traffic Split</span>
          <p className="font-medium">{experiment.trafficSplit || '50/50'}</p>
        </div>
      </div>

      {experiment.results && variant === 'completed' && (
        <div className="bg-green-50 p-md rounded-md mb-lg">
          <h4 className="font-medium text-green-800 mb-sm">Results</h4>
          <p className="text-sm text-green-700">
            Variant B improved conversion by {experiment.results.improvement}% 
            with {experiment.results.confidence}% confidence
          </p>
        </div>
      )}

      <div className="flex justify-between items-center">
        {getActionButtons()}
        <span className="text-xs text-text-secondary">
          {experiment.startDate && `Started: ${experiment.startDate}`}
        </span>
      </div>
    </div>
  );
};

export default ExperimentRunner;