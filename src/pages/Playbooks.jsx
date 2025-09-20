import React, { useState } from 'react';
import PlaybookStep from '../components/PlaybookStep';
import { BookOpen, Play, CheckCircle } from 'lucide-react';

const Playbooks = () => {
  const [selectedPlaybook, setSelectedPlaybook] = useState(null);
  const [completedSteps, setCompletedSteps] = useState(new Set());

  const playbooks = [
    {
      id: 1,
      name: 'Reduce Customer Churn',
      description: 'A comprehensive guide to identify at-risk customers and implement retention strategies',
      category: 'Retention',
      estimatedTime: '2-3 weeks',
      difficulty: 'Intermediate',
      successRate: '78%',
      steps: [
        {
          id: 1,
          title: 'Identify Churn Indicators',
          description: 'Set up tracking for key behavioral signals that predict churn',
          variant: 'instructions',
          estimatedTime: '2-3 hours',
          details: 'Monitor metrics like login frequency, feature usage decline, support ticket volume, and payment delays. Set up automated alerts when these indicators cross defined thresholds.'
        },
        {
          id: 2,
          title: 'Segment At-Risk Users',
          description: 'Create user segments based on churn probability',
          variant: 'checklist',
          estimatedTime: '1-2 hours',
          checklist: [
            'High risk: Multiple negative indicators',
            'Medium risk: 1-2 negative indicators',
            'Low risk: Early warning signs',
            'Create automated segments in your analytics tool'
          ]
        },
        {
          id: 3,
          title: 'Design Retention Email Campaign',
          description: 'Create personalized retention emails for each segment',
          variant: 'template',
          estimatedTime: '4-6 hours',
          template: `Subject: We miss you, [Name]! Let's get you back on track

Hi [Name],

We noticed you haven't been as active lately. Is everything okay?

[Personalized content based on their usage pattern]

Here's what we can do to help:
- Schedule a 15-minute check-in call
- Provide additional training resources
- Offer a special discount on your next billing cycle

Best regards,
[Your Name]`
        }
      ]
    },
    {
      id: 2,
      name: 'Increase User Activation',
      description: 'Guide new users to their first "aha moment" and improve activation rates',
      category: 'Onboarding',
      estimatedTime: '1-2 weeks',
      difficulty: 'Beginner',
      successRate: '85%',
      steps: [
        {
          id: 1,
          title: 'Define Activation Metrics',
          description: 'Identify the key actions that indicate successful activation',
          variant: 'instructions',
          estimatedTime: '1-2 hours',
          details: 'Analyze user behavior data to identify the actions that correlate with long-term retention. Common activation events include completing profile setup, using core features, or inviting team members.'
        },
        {
          id: 2,
          title: 'Map User Journey',
          description: 'Document the current onboarding flow and identify friction points',
          variant: 'checklist',
          estimatedTime: '2-3 hours',
          checklist: [
            'Document each step in current onboarding',
            'Identify drop-off points in the funnel',
            'Survey users who didn\'t activate',
            'Interview successfully activated users'
          ]
        }
      ]
    },
    {
      id: 3,
      name: 'Optimize Conversion Funnel',
      description: 'Systematic approach to identify and fix conversion bottlenecks',
      category: 'Conversion',
      estimatedTime: '3-4 weeks',
      difficulty: 'Advanced',
      successRate: '72%',
      steps: [
        {
          id: 1,
          title: 'Funnel Analysis Setup',
          description: 'Configure comprehensive funnel tracking and analysis',
          variant: 'instructions',
          estimatedTime: '3-4 hours',
          details: 'Set up funnel tracking in your analytics tool to monitor user progression through key conversion steps. Include micro-conversions and identify the biggest drop-off points.'
        }
      ]
    }
  ];

  const toggleStepComplete = (stepId) => {
    const newCompleted = new Set(completedSteps);
    if (newCompleted.has(stepId)) {
      newCompleted.delete(stepId);
    } else {
      newCompleted.add(stepId);
    }
    setCompletedSteps(newCompleted);
  };

  const getProgressPercentage = (playbook) => {
    if (!selectedPlaybook || selectedPlaybook.id !== playbook.id) return 0;
    const completed = playbook.steps.filter(step => completedSteps.has(step.id)).length;
    return Math.round((completed / playbook.steps.length) * 100);
  };

  if (selectedPlaybook) {
    return (
      <div className="space-y-xxl animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <button
              onClick={() => setSelectedPlaybook(null)}
              className="text-primary hover:underline mb-sm"
            >
              ← Back to Playbooks
            </button>
            <h1 className="text-3xl font-bold text-text-primary mb-sm">{selectedPlaybook.name}</h1>
            <p className="text-text-secondary">{selectedPlaybook.description}</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-text-secondary mb-sm">Progress</div>
            <div className="text-2xl font-bold text-text-primary">
              {getProgressPercentage(selectedPlaybook)}%
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="card p-lg">
          <div className="flex items-center justify-between mb-md">
            <h3 className="font-semibold text-text-primary">Playbook Progress</h3>
            <span className="text-sm text-text-secondary">
              {selectedPlaybook.steps.filter(step => completedSteps.has(step.id)).length} of {selectedPlaybook.steps.length} steps completed
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${getProgressPercentage(selectedPlaybook)}%` }}
            />
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-lg">
          {selectedPlaybook.steps.map((step, index) => (
            <PlaybookStep
              key={step.id}
              step={step}
              variant={step.variant}
              isCompleted={completedSteps.has(step.id)}
              onToggleComplete={() => toggleStepComplete(step.id)}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-xxl animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-sm">Growth Playbooks</h1>
        <p className="text-text-secondary">Pre-built, step-by-step guides to solve common growth challenges</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
        <div className="card p-lg">
          <div className="flex items-center space-x-sm mb-sm">
            <BookOpen className="h-5 w-5 text-accent" />
            <span className="text-sm font-medium text-text-secondary">Total Playbooks</span>
          </div>
          <span className="text-2xl font-bold text-text-primary">24</span>
        </div>
        <div className="card p-lg">
          <div className="flex items-center space-x-sm mb-sm">
            <Play className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-text-secondary">In Progress</span>
          </div>
          <span className="text-2xl font-bold text-text-primary">3</span>
        </div>
        <div className="card p-lg">
          <div className="flex items-center space-x-sm mb-sm">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <span className="text-sm font-medium text-text-secondary">Completed</span>
          </div>
          <span className="text-2xl font-bold text-text-primary">8</span>
        </div>
        <div className="card p-lg">
          <div className="flex items-center space-x-sm mb-sm">
            <BookOpen className="h-5 w-5 text-accent" />
            <span className="text-sm font-medium text-text-secondary">Avg Success Rate</span>
          </div>
          <span className="text-2xl font-bold text-text-primary">78%</span>
        </div>
      </div>

      {/* Playbooks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
        {playbooks.map((playbook) => (
          <div key={playbook.id} className="card p-lg hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-start justify-between mb-md">
              <h3 className="font-semibold text-text-primary">{playbook.name}</h3>
              <span className="text-xs bg-accent bg-opacity-10 text-accent px-sm py-xs rounded">
                {playbook.category}
              </span>
            </div>
            
            <p className="text-text-secondary text-sm mb-lg">{playbook.description}</p>
            
            <div className="space-y-sm mb-lg">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Duration:</span>
                <span className="text-text-primary">{playbook.estimatedTime}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Difficulty:</span>
                <span className={`
                  ${playbook.difficulty === 'Beginner' ? 'text-green-600' : 
                    playbook.difficulty === 'Intermediate' ? 'text-yellow-600' : 
                    'text-red-600'}
                `}>
                  {playbook.difficulty}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Success Rate:</span>
                <span className="text-text-primary">{playbook.successRate}</span>
              </div>
            </div>
            
            <button
              onClick={() => setSelectedPlaybook(playbook)}
              className="btn-primary w-full"
            >
              Start Playbook
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Playbooks;