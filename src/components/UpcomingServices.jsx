import React from 'react';

function UpcomingServices({ schedule, vehicles }) {
  const getMileageDifference = (vehiclePlate, nextMileage) => {
    const vehicle = vehicles.find(v => v.plate === vehiclePlate);
    return vehicle ? nextMileage - vehicle.mileage : 0;
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Upcoming Services</h2>
        <i className="fas fa-tools fa-2x"></i>
      </div>
      <div className="service-list">
        {schedule.map(item => (
          <div key={item.id} className={
            item.status === 'Due Now' ? 'service-due' : 
            item.status === 'Due Soon' ? 'service-soon' : 'service-ok'
          }>
            <div className="service-item">
              <div className="service-info">
                <strong>{item.vehicle}</strong>
                <p>{item.type} due in {getMileageDifference(item.vehicle, item.nextMileage)} miles</p>
              </div>
              <div className="service-date">{item.nextDate}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UpcomingServices;