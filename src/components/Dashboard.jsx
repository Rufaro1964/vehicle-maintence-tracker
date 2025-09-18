import React from 'react';
import StatsCard from './StatsCard';
import UpcomingServices from './UpcomingServices';

function Dashboard({ data }) {
  const stats = [
    { value: data.vehicles.length, label: 'Total Vehicles' },
    { value: data.schedule.filter(s => s.status === 'Due Now').length, label: 'Due for Service' },
    { value: data.issues.filter(i => i.status !== 'Resolved').length, label: 'Active Issues' },
    { value: '$1,250', label: 'Monthly Maintenance' }
  ];

  return (
    <div className="dashboard">
      <StatsCard 
        title="Fleet Overview"
        icon="fas fa-car-side fa-2x"
        stats={stats}
      />
      <UpcomingServices schedule={data.schedule} vehicles={data.vehicles} />
    </div>
  );
}

export default Dashboard;