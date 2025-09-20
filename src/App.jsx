import React, { useState } from 'react';
import AppShell from './components/AppShell';
import Dashboard from './pages/Dashboard';
import Experiments from './pages/Experiments';
import Playbooks from './pages/Playbooks';
import DataConnectors from './pages/DataConnectors';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'experiments':
        return <Experiments />;
      case 'playbooks':
        return <Playbooks />;
      case 'connectors':
        return <DataConnectors />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppShell currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </AppShell>
  );
}

export default App;