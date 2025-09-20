import React, { useState } from 'react';
import DataConnectorSetup from '../components/DataConnectorSetup';
import { Database, CheckCircle, AlertCircle, Clock, Plus } from 'lucide-react';

const DataConnectors = () => {
  const [connectors, setConnectors] = useState([
    {
      id: 1,
      name: 'Google Analytics',
      type: 'Analytics',
      description: 'Connect your Google Analytics account to track website traffic, user behavior, and conversion data.',
      status: 'connected',
      features: ['Website Traffic', 'User Behavior', 'Conversion Tracking', 'Goal Tracking'],
      lastSync: '2 minutes ago',
      recordsCount: '1.2M',
      docsUrl: 'https://developers.google.com/analytics'
    },
    {
      id: 2,
      name: 'Stripe',
      type: 'Payments',
      description: 'Integrate with Stripe to analyze payment data, subscription metrics, and revenue trends.',
      status: 'connected',
      features: ['Payment Data', 'Subscription Metrics', 'Revenue Analytics', 'Customer LTV'],
      lastSync: '5 minutes ago',
      recordsCount: '850K',
      docsUrl: 'https://stripe.com/docs/api'
    },
    {
      id: 3,
      name: 'Salesforce',
      type: 'CRM',
      description: 'Connect your Salesforce CRM to analyze sales pipeline, lead quality, and customer relationships.',
      status: 'error',
      features: ['Sales Pipeline', 'Lead Tracking', 'Customer Data', 'Deal Analytics'],
      error: 'Authentication expired. Please reconnect your account.',
      docsUrl: 'https://developer.salesforce.com'
    },
    {
      id: 4,
      name: 'HubSpot',
      type: 'Marketing',
      description: 'Integrate HubSpot to track marketing campaigns, lead generation, and email performance.',
      status: 'pending',
      features: ['Marketing Campaigns', 'Lead Generation', 'Email Analytics', 'Contact Management'],
      docsUrl: 'https://developers.hubspot.com'
    },
    {
      id: 5,
      name: 'Mixpanel',
      type: 'Analytics',
      description: 'Connect Mixpanel for advanced product analytics and user behavior tracking.',
      status: 'pending',
      features: ['Event Tracking', 'Funnel Analysis', 'Cohort Analysis', 'User Segmentation'],
      docsUrl: 'https://developer.mixpanel.com'
    },
    {
      id: 6,
      name: 'Intercom',
      type: 'Support',
      description: 'Integrate Intercom to analyze customer support metrics and user engagement.',
      status: 'pending',
      features: ['Support Tickets', 'User Messages', 'Response Times', 'Satisfaction Scores'],
      docsUrl: 'https://developers.intercom.com'
    }
  ]);

  const handleConnect = (connectorId) => {
    setConnectors(connectors.map(connector => 
      connector.id === connectorId 
        ? { ...connector, status: 'connected', lastSync: 'Just now', recordsCount: '0' }
        : connector
    ));
  };

  const handleDisconnect = (connectorId) => {
    setConnectors(connectors.map(connector => 
      connector.id === connectorId 
        ? { ...connector, status: 'pending' }
        : connector
    ));
  };

  const handleTest = (connectorId) => {
    console.log('Testing connection for connector:', connectorId);
    // Simulate test - in real app this would make an API call
  };

  const getStatusStats = () => {
    const stats = connectors.reduce((acc, connector) => {
      acc[connector.status] = (acc[connector.status] || 0) + 1;
      return acc;
    }, {});
    
    return {
      connected: stats.connected || 0,
      pending: stats.pending || 0,
      error: stats.error || 0,
      total: connectors.length
    };
  };

  const stats = getStatusStats();

  return (
    <div className="space-y-xxl animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-sm">Data Connectors</h1>
          <p className="text-text-secondary">Connect your data sources to create a unified view of your business performance</p>
        </div>
        <button className="btn-primary flex items-center space-x-sm">
          <Plus className="h-4 w-4" />
          <span>Add Connector</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
        <div className="card p-lg">
          <div className="flex items-center space-x-sm mb-sm">
            <Database className="h-5 w-5 text-accent" />
            <span className="text-sm font-medium text-text-secondary">Total Connectors</span>
          </div>
          <span className="text-2xl font-bold text-text-primary">{stats.total}</span>
        </div>
        <div className="card p-lg">
          <div className="flex items-center space-x-sm mb-sm">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <span className="text-sm font-medium text-text-secondary">Connected</span>
          </div>
          <span className="text-2xl font-bold text-text-primary">{stats.connected}</span>
        </div>
        <div className="card p-lg">
          <div className="flex items-center space-x-sm mb-sm">
            <Clock className="h-5 w-5 text-gray-400" />
            <span className="text-sm font-medium text-text-secondary">Pending</span>
          </div>
          <span className="text-2xl font-bold text-text-primary">{stats.pending}</span>
        </div>
        <div className="card p-lg">
          <div className="flex items-center space-x-sm mb-sm">
            <AlertCircle className="h-5 w-5 text-red-600" />
            <span className="text-sm font-medium text-text-secondary">Errors</span>
          </div>
          <span className="text-2xl font-bold text-text-primary">{stats.error}</span>
        </div>
      </div>

      {/* Data Health Overview */}
      <div className="card p-lg">
        <h2 className="text-xl font-semibold text-text-primary mb-lg">Data Health Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-sm">98.5%</div>
            <div className="text-sm text-text-secondary">Data Quality Score</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-sm">2.1M</div>
            <div className="text-sm text-text-secondary">Total Records</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent mb-sm">Real-time</div>
            <div className="text-sm text-text-secondary">Sync Frequency</div>
          </div>
        </div>
      </div>

      {/* Connected Connectors */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-lg">Connected Sources</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
          {connectors
            .filter(connector => connector.status === 'connected')
            .map(connector => (
              <DataConnectorSetup
                key={connector.id}
                connector={connector}
                variant="connected"
                onConnect={() => handleConnect(connector.id)}
                onDisconnect={() => handleDisconnect(connector.id)}
                onTest={() => handleTest(connector.id)}
              />
            ))}
        </div>
      </div>

      {/* Available Connectors */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-lg">Available Connectors</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
          {connectors
            .filter(connector => connector.status !== 'connected')
            .map(connector => (
              <DataConnectorSetup
                key={connector.id}
                connector={connector}
                variant={connector.status}
                onConnect={() => handleConnect(connector.id)}
                onDisconnect={() => handleDisconnect(connector.id)}
                onTest={() => handleTest(connector.id)}
              />
            ))}
        </div>
      </div>

      {/* Data Integration Guide */}
      <div className="card p-lg">
        <h2 className="text-xl font-semibold text-text-primary mb-lg">Integration Benefits</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          <div>
            <h3 className="font-medium text-text-primary mb-sm">Unified Analytics</h3>
            <p className="text-sm text-text-secondary">
              Combine data from all your tools to get a complete picture of your customer journey and business performance.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-text-primary mb-sm">AI-Powered Insights</h3>
            <p className="text-sm text-text-secondary">
              Our AI engine analyzes data across all connected sources to provide more accurate predictions and recommendations.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-text-primary mb-sm">Automated Reporting</h3>
            <p className="text-sm text-text-secondary">
              Generate comprehensive reports automatically by pulling data from all connected sources in real-time.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-text-primary mb-sm">Data Security</h3>
            <p className="text-sm text-text-secondary">
              Enterprise-grade security with encrypted connections, regular audits, and compliance with GDPR and SOC 2.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataConnectors;