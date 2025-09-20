import React, { useState } from 'react';
import ExperimentRunner from '../components/ExperimentRunner';
import DataTable from '../components/DataTable';
import { Plus, Flask } from 'lucide-react';

const Experiments = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [experiments] = useState([
    {
      id: 1,
      name: 'Checkout Button Color Test',
      hypothesis: 'Green checkout button will increase conversion rate by 15%',
      status: 'active',
      variants: ['Control (Blue)', 'Variant A (Green)'],
      duration: '14 days',
      trafficSplit: '50/50',
      startDate: '2024-01-15',
      metrics: ['Conversion Rate', 'Revenue per Visitor'],
    },
    {
      id: 2,
      name: 'Email Subject Line Test',
      hypothesis: 'Personalized subject lines will improve open rates',
      status: 'completed',
      variants: ['Generic Subject', 'Personalized Subject'],
      duration: '7 days',
      trafficSplit: '50/50',
      startDate: '2024-01-08',
      results: {
        improvement: '+23.4',
        confidence: '96'
      }
    },
    {
      id: 3,
      name: 'Onboarding Flow Simplification',
      hypothesis: 'Reducing steps from 5 to 3 will increase completion rate',
      status: 'draft',
      variants: ['Current Flow', 'Simplified Flow'],
      duration: '21 days',
      trafficSplit: '70/30'
    }
  ]);

  const tableColumns = [
    { key: 'name', header: 'Experiment Name' },
    { 
      key: 'status', 
      header: 'Status',
      render: (value) => (
        <span className={`px-sm py-xs rounded text-xs font-medium ${
          value === 'active' ? 'bg-green-100 text-green-800' :
          value === 'completed' ? 'bg-blue-100 text-blue-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value.toUpperCase()}
        </span>
      )
    },
    { key: 'duration', header: 'Duration' },
    { 
      key: 'variants', 
      header: 'Variants',
      render: (value) => value?.length || 0
    },
    { key: 'startDate', header: 'Start Date' },
  ];

  return (
    <div className="space-y-xxl animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-sm">Experiment Manager</h1>
          <p className="text-text-secondary">Design, run, and analyze A/B tests to optimize your growth</p>
        </div>
        <button 
          onClick={() => setShowCreateForm(true)}
          className="btn-primary flex items-center space-x-sm"
        >
          <Plus className="h-4 w-4" />
          <span>New Experiment</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
        <div className="card p-lg">
          <div className="flex items-center space-x-sm mb-sm">
            <Flask className="h-5 w-5 text-accent" />
            <span className="text-sm font-medium text-text-secondary">Total Experiments</span>
          </div>
          <span className="text-2xl font-bold text-text-primary">127</span>
        </div>
        <div className="card p-lg">
          <div className="flex items-center space-x-sm mb-sm">
            <Flask className="h-5 w-5 text-green-600" />
            <span className="text-sm font-medium text-text-secondary">Active</span>
          </div>
          <span className="text-2xl font-bold text-text-primary">8</span>
        </div>
        <div className="card p-lg">
          <div className="flex items-center space-x-sm mb-sm">
            <Flask className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-text-secondary">Completed</span>
          </div>
          <span className="text-2xl font-bold text-text-primary">119</span>
        </div>
        <div className="card p-lg">
          <div className="flex items-center space-x-sm mb-sm">
            <Flask className="h-5 w-5 text-accent" />
            <span className="text-sm font-medium text-text-secondary">Win Rate</span>
          </div>
          <span className="text-2xl font-bold text-text-primary">67%</span>
        </div>
      </div>

      {/* Active Experiments */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-lg">Active Experiments</h2>
        <div className="space-y-lg">
          {experiments
            .filter(exp => exp.status === 'active')
            .map(experiment => (
              <ExperimentRunner
                key={experiment.id}
                experiment={experiment}
                variant="active"
                onPause={() => console.log('Pause experiment:', experiment.id)}
                onStop={() => console.log('Stop experiment:', experiment.id)}
              />
            ))}
        </div>
      </div>

      {/* All Experiments Table */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-lg">All Experiments</h2>
        <DataTable
          data={experiments}
          columns={tableColumns}
          variant="withSorting"
        />
      </div>

      {/* Create Experiment Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-lg z-50">
          <div className="bg-surface rounded-lg shadow-modal max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-lg border-b border-border">
              <h3 className="text-lg font-semibold text-text-primary">Create New Experiment</h3>
            </div>
            
            <div className="p-lg space-y-lg">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-sm">
                  Experiment Name
                </label>
                <input type="text" className="input" placeholder="e.g., Homepage Hero Test" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-sm">
                  Hypothesis
                </label>
                <textarea 
                  className="input h-20"
                  placeholder="e.g., Changing the hero button from blue to green will increase click-through rate by 10%"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-sm">
                    Duration (days)
                  </label>
                  <input type="number" className="input" placeholder="14" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-sm">
                    Traffic Split
                  </label>
                  <select className="input">
                    <option>50/50</option>
                    <option>70/30</option>
                    <option>80/20</option>
                    <option>90/10</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-sm">
                  Primary Metric
                </label>
                <select className="input">
                  <option>Conversion Rate</option>
                  <option>Click-through Rate</option>
                  <option>Revenue per Visitor</option>
                  <option>Sign-up Rate</option>
                  <option>Time on Page</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-sm">
                  Variants
                </label>
                <div className="space-y-sm">
                  <input type="text" className="input" placeholder="Control (Current Version)" />
                  <input type="text" className="input" placeholder="Variant A (New Version)" />
                </div>
              </div>
            </div>
            
            <div className="p-lg border-t border-border flex justify-end space-x-sm">
              <button 
                onClick={() => setShowCreateForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  setShowCreateForm(false);
                  // Handle create experiment
                }}
                className="btn-primary"
              >
                Create Experiment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Experiments;