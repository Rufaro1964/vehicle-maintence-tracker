import React from 'react';

function TabNavigation({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'vehicles', label: 'Vehicles' },
    { id: 'issues', label: 'Issues Log' },
    { id: 'maintenance', label: 'Maintenance' },
    { id: 'schedule', label: 'Service Schedule' }
  ];

  return (
    <div className="tabs">
      {tabs.map(tab => (
        <div 
          key={tab.id}
          className={`tab ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </div>
      ))}
    </div>
  );
}

export default TabNavigation;