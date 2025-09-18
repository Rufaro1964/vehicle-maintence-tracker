import React from 'react';

function ServiceSchedule({ schedule }) {
  const getStatusBadge = (status) => {
    let badgeClass = '';
    if (status === 'Due Now') badgeClass = 'badge-due';
    else if (status === 'Due Soon') badgeClass = 'badge-soon';
    else badgeClass = 'badge-ok';
    
    return <span className={`status-badge ${badgeClass}`}>{status}</span>;
  };

  return (
    <div className="tab-content" id="schedule">
      <div className="card-header">
        <h2 className="card-title">Service Schedule</h2>
        <button className="btn btn-primary">Schedule Service</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Vehicle</th>
            <th>Last Service</th>
            <th>Service Type</th>
            <th>Next Service Date</th>
            <th>Next Service Mileage</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {schedule.map(item => (
            <tr key={item.id}>
              <td>{item.vehicle}</td>
              <td>{item.lastService}</td>
              <td>{item.type}</td>
              <td>{item.nextDate}</td>
              <td>{item.nextMileage.toLocaleString()}</td>
              <td>{getStatusBadge(item.status)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ServiceSchedule;