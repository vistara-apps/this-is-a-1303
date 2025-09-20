import React, { useState } from 'react';
import { CheckCircle, Circle, FileText, List, Settings } from 'lucide-react';

const PlaybookStep = ({ 
  step,
  variant = 'instructions',
  isCompleted = false,
  onToggleComplete,
  className = ''
}) => {
  const [expanded, setExpanded] = useState(false);

  const getIcon = () => {
    switch (variant) {
      case 'checklist':
        return isCompleted ? 
          <CheckCircle className="h-5 w-5 text-green-600" /> : 
          <Circle className="h-5 w-5 text-gray-400" />;
      case 'template':
        return <Settings className="h-5 w-5 text-blue-600" />;
      default:
        return <FileText className="h-5 w-5 text-accent" />;
    }
  };

  return (
    <div className={`card p-lg ${className}`}>
      <div className="flex items-start space-x-md">
        <button 
          onClick={onToggleComplete}
          className="mt-xs"
          disabled={variant !== 'checklist'}
        >
          {getIcon()}
        </button>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-sm">
            <h3 className={`font-medium ${isCompleted ? 'line-through text-text-secondary' : 'text-text-primary'}`}>
              {step.title}
            </h3>
            <span className="text-xs bg-gray-100 text-gray-700 px-sm py-xs rounded uppercase">
              {variant}
            </span>
          </div>

          <p className="text-text-secondary mb-md">{step.description}</p>

          {step.details && (
            <div>
              <button
                onClick={() => setExpanded(!expanded)}
                className="text-sm text-primary hover:underline mb-sm"
              >
                {expanded ? 'Hide Details' : 'Show Details'}
              </button>
              
              {expanded && (
                <div className="bg-gray-50 p-md rounded-md">
                  {variant === 'checklist' && step.checklist && (
                    <ul className="space-y-xs">
                      {step.checklist.map((item, index) => (
                        <li key={index} className="flex items-center space-x-sm">
                          <Circle className="h-3 w-3 text-gray-400" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  
                  {variant === 'template' && step.template && (
                    <pre className="text-sm bg-white p-sm rounded border overflow-x-auto">
                      {step.template}
                    </pre>
                  )}
                  
                  {variant === 'instructions' && (
                    <div className="text-sm space-y-sm">
                      {step.details.split('\n').map((line, index) => (
                        <p key={index}>{line}</p>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {step.estimatedTime && (
            <div className="text-xs text-text-secondary mt-md">
              Estimated time: {step.estimatedTime}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlaybookStep;