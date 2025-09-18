import React from 'react';

function VehicleList({ vehicles, onAddVehicle }) {
  return (
    <div className="tab-content active" id="vehicles">
      <div className="card-header">
        <h2 className="card-title">Vehicle Inventory</h2>
        <button className="btn btn-primary" onClick={onAddVehicle}>Add Vehicle</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Number Plate</th>
            <th>Make/Model</th>
            <th>Year</th>
            <th>VIN</th>
            <th>Current Mileage</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {vehicles.map(vehicle => (
            <tr key={vehicle.id}>
              <td>{vehicle.plate}</td>
              <td>{vehicle.make}</td>
              <td>{vehicle.year}</td>
              <td>{vehicle.vin}</td>
              <td>{vehicle.mileage.toLocaleString()}</td>
              <td>
                <button className="btn btn-primary">View</button>
                <button className="btn btn-danger">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default VehicleList;