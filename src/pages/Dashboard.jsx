import React from 'react';
import MetricCard from '../components/MetricCard';
import InsightCard from '../components/InsightCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const Dashboard = () => {
  // Mock data
  const revenueData = [
    { month: 'Jan', revenue: 45000, users: 1200 },
    { month: 'Feb', revenue: 52000, users: 1350 },
    { month: 'Mar', revenue: 48000, users: 1280 },
    { month: 'Apr', revenue: 61000, users: 1540 },
    { month: 'May', revenue: 55000, users: 1420 },
    { month: 'Jun', revenue: 67000, users: 1680 },
  ];

  const conversionData = [
    { step: 'Visitors', count: 10000 },
    { step: 'Sign Ups', count: 2500 },
    { step: 'Trial', count: 1200 },
    { step: 'Paid', count: 480 },
  ];

  const insights = [
    {
      type: 'anomalyAlert',
      title: 'Conversion Rate Drop Detected',
      description: 'Your signup conversion rate has dropped by 15% over the past week. This appears to be related to recent changes in the onboarding flow.',
      recommendations: [
        'Revert the recent onboarding form changes',
        'Run an A/B test comparing old vs new signup flow',
        'Check for technical issues in form submission'
      ],
      confidenceScore: 89,
      impactScore: 67
    },
    {
      type: 'withRecommendations',
      title: 'Opportunity: Email Campaign Optimization',
      description: 'Users who receive welcome emails within 1 hour show 40% higher activation rates.',
      recommendations: [
        'Implement immediate welcome email triggers',
        'Personalize email content based on signup source',
        'Add onboarding checklist to welcome emails'
      ],
      confidenceScore: 94,
      impactScore: 82
    }
  ];

  return (
    <div className="space-y-xxl animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-sm">Dashboard</h1>
        <p className="text-text-secondary">Monitor your key growth metrics and AI-powered insights</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
        <MetricCard
          title="Monthly Revenue"
          value="$67,000"
          variant="withTrend"
          trend="up"
          trendValue="+12.3%"
        />
        <MetricCard
          title="Active Users"
          value="1,680"
          variant="withTrend"
          trend="up"
          trendValue="+8.5%"
        />
        <MetricCard
          title="Conversion Rate"
          value="4.8%"
          variant="withTrend"
          trend="down"
          trendValue="-1.2%"
        />
        <MetricCard
          title="Churn Rate"
          value="2.1%"
          variant="withTrend"
          trend="down"
          trendValue="-0.3%"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        <div className="card p-lg">
          <h3 className="text-lg font-semibold text-text-primary mb-lg">Revenue & User Growth</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="hsl(220, 80%, 50%)" strokeWidth={2} />
                <Line yAxisId="right" type="monotone" dataKey="users" stroke="hsl(170, 70%, 45%)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-lg">
          <h3 className="text-lg font-semibold text-text-primary mb-lg">Conversion Funnel</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={conversionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="step" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(220, 80%, 50%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-lg">AI Insights & Recommendations</h2>
        <div className="space-y-lg">
          {insights.map((insight, index) => (
            <InsightCard
              key={index}
              {...insight}
              onAccept={() => console.log('Accepted insight:', insight.title)}
              onReject={() => console.log('Rejected insight:', insight.title)}
            />
          ))}
        </div>
      </div>

      {/* What-If Scenario Simulation */}
      <div className="card p-lg">
        <h2 className="text-xl font-semibold text-text-primary mb-lg">What-If Scenario Simulation</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-sm">
              Pricing Change
            </label>
            <select className="input">
              <option>+10% price increase</option>
              <option>+5% price increase</option>
              <option>No change</option>
              <option>-5% price decrease</option>
              <option>-10% price decrease</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-sm">
              Marketing Spend
            </label>
            <select className="input">
              <option>+50% increase</option>
              <option>+25% increase</option>
              <option>Current level</option>
              <option>-25% decrease</option>
              <option>-50% decrease</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-sm">
              Feature Launch
            </label>
            <select className="input">
              <option>Premium feature</option>
              <option>Mobile app</option>
              <option>API access</option>
              <option>No new feature</option>
            </select>
          </div>
        </div>
        <div className="mt-lg">
          <button className="btn-primary">
            Run Simulation
          </button>
        </div>
        
        <div className="mt-lg p-md bg-blue-50 rounded-md">
          <h4 className="font-medium text-blue-800 mb-sm">Projected Impact (3 months)</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md text-sm">
            <div>
              <span className="text-blue-600">Revenue:</span>
              <span className="font-medium ml-sm">+18.5% ($79,500)</span>
            </div>
            <div>
              <span className="text-blue-600">Users:</span>
              <span className="font-medium ml-sm">+12.3% (1,887)</span>
            </div>
            <div>
              <span className="text-blue-600">Churn:</span>
              <span className="font-medium ml-sm">-0.8% (1.3%)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;