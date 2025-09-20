import React from 'react';
import { CheckCircle, AlertCircle, Clock, ExternalLink } from 'lucide-react';

const DataConnectorSetup = ({ 
  connector,
  variant = 'pending',
  onConnect,
  onDisconnect,
  onTest,
  className = ''
}) => {
  const getStatusIcon = () => {
    switch (variant) {
      case 'connected':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Clock className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusColor = () => {
    switch (variant) {
      case 'connected':
        return 'border-l-green-500';
      case 'error':
        return 'border-l-red-500';
      default:
        return 'border-l-gray-400';
    }
  };

  const getActionButton = () => {
    switch (variant) {
      case 'connected':
        return (
          <div className="flex space-x-sm">
            <button onClick={onTest} className="btn-secondary text-sm">
              Test Connection
            </button>
            <button onClick={onDisconnect} className="btn-secondary text-sm">
              Disconnect
            </button>
          </div>
        );
      case 'error':
        return (
          <button onClick={onConnect} className="btn-primary text-sm">
            Retry Connection
          </button>
        );
      default:
        return (
          <button onClick={onConnect} className="btn-primary text-sm">
            Connect
          </button>
        );
    }
  };

  return (
    <div className={`card p-lg border-l-4 ${getStatusColor()} ${className}`}>
      <div className="flex items-center justify-between mb-md">
        <div className="flex items-center space-x-md">
          <div className="w-10 h-10 bg-gray-100 rounded-md flex items-center justify-center">
            <span className="text-sm font-bold text-gray-600">
              {connector.name.charAt(0)}
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">{connector.name}</h3>
            <p className="text-sm text-text-secondary">{connector.type}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-sm">
          {getStatusIcon()}
          <span className="text-xs bg-gray-100 text-gray-700 px-sm py-xs rounded uppercase">
            {variant}
          </span>
        </div>
      </div>

      <p className="text-text-secondary mb-lg">{connector.description}</p>

      {connector.features && (
        <div className="mb-lg">
          <h4 className="text-sm font-medium text-text-primary mb-sm">Features:</h4>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-xs text-sm text-text-secondary">
            {connector.features.map((feature, index) => (
              <li key={index} className="flex items-center space-x-xs">
                <CheckCircle className="h-3 w-3 text-green-500" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {variant === 'connected' && connector.lastSync && (
        <div className="bg-green-50 p-md rounded-md mb-lg">
          <p className="text-sm text-green-700">
            Last synced: {connector.lastSync} • {connector.recordsCount} records
          </p>
        </div>
      )}

      {variant === 'error' && connector.error && (
        <div className="bg-red-50 p-md rounded-md mb-lg">
          <p className="text-sm text-red-700">{connector.error}</p>
        </div>
      )}

      <div className="flex justify-between items-center">
        {getActionButton()}
        
        {connector.docsUrl && (
          <a
            href={connector.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary hover:underline flex items-center space-x-xs"
          >
            <span>Documentation</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>
    </div>
  );
};

export default DataConnectorSetup;