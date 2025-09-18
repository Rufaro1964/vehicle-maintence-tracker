import React, { useState } from 'react';

function AddVehicleModal({ isOpen, onClose, onAddVehicle }) {
  const [formData, setFormData] = useState({
    plate: '',
    make: '',
    year: new Date().getFullYear(),
    vin: '',
    mileage: 0
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddVehicle({
      ...formData,
      id: Date.now(), // Simple ID generation
      mileage: parseInt(formData.mileage),
      year: parseInt(formData.year)
    });
    // Reset form
    setFormData({
      plate: '',
      make: '',
      year: new Date().getFullYear(),
      vin: '',
      mileage: 0
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal show">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Add New Vehicle</h2>
          <span className="close" onClick={onClose}>&times;</span>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="numberPlate">Number Plate</label>
            <input 
              type="text" 
              id="numberPlate" 
              name="plate"
              value={formData.plate}
              onChange={handleChange}
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="makeModel">Make/Model</label>
            <input 
              type="text" 
              id="makeModel" 
              name="make"
              value={formData.make}
              onChange={handleChange}
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="year">Year</label>
            <input 
              type="number" 
              id="year" 
              name="year"
              value={formData.year}
              onChange={handleChange}
              min="1990" 
              max={new Date().getFullYear()}
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="vin">VIN</label>
            <input 
              type="text" 
              id="vin" 
              name="vin"
              value={formData.vin}
              onChange={handleChange}
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="currentMileage">Current Mileage</label>
            <input 
              type="number" 
              id="currentMileage" 
              name="mileage"
              value={formData.mileage}
              onChange={handleChange}
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary">Add Vehicle</button>
        </form>
      </div>
    </div>
  );
}

export default AddVehicleModal;