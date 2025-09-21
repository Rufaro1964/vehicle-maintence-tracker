import React from 'react';
import {sampleData} from  '../data/sampleData';

function IssuesLog() {
  const issues = sampleData.issues;

  const getStatusBadge = (status) => {
    let badgeClass = '';
    if (status === 'Open') badgeClass = 'badge-due';
    else if (status === 'In Progress') badgeClass = 'badge-soon';
    else badgeClass = 'badge-ok';
    
    return <span className={`status-badge ${badgeClass}`}>{status}</span>;
  };

  return (
    <div className="tab-content" id="issues">
      <div className="card-header">
        <h2 className="card-title">Issues Log</h2>
        <button className="btn btn-primary">Report Issue</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Vehicle</th>
            <th>Description</th>
            <th>Mileage</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {issues.map(issue => (
            <tr key={issue.id}>
              <td>{issue.date}</td>
              <td>{issue.vehicle}</td>
              <td>{issue.description}</td>
              <td>{issue.mileage.toLocaleString()}</td>
            
              <td>{getStatusBadge(issue.status)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default IssuesLog;