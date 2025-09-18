import React from 'react';

function MaintenanceRecords({ maintenance }) {
  return (
    <div className="tab-content" id="maintenance">
      <div className="card-header">
        <h2 className="card-title">Maintenance Records</h2>
        <button className="btn btn-primary">Add Record</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Vehicle</th>
            <th>Service Performed</th>
            <th>Cost</th>
            <th>Mileage</th>
          </tr>
        </thead>
        <tbody>
          {maintenance.map(record => (
            <tr key={record.id}>
              <td>{record.date}</td>
              <td>{record.vehicle}</td>
              <td>{record.service}</td>
              <td>${record.cost}</td>
              <td>{record.mileage.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MaintenanceRecords;