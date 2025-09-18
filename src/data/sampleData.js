export const sampleData = {
  vehicles: [
    { id: 1, plate: 'ABC123', make: 'Ford Transit', year: 2020, vin: '1FTNS2EWXADA12345', mileage: 45250 },
    { id: 2, plate: 'XYZ789', make: 'Toyota Camry', year: 2021, vin: '4T1BF1FKXHU789456', mileage: 32100 },
    { id: 3, plate: 'DEF456', make: 'Honda Civic', year: 2019, vin: '2HGFC2F56LH654321', mileage: 58700 }
  ],
  issues: [
    { id: 1, date: '09/15/2023', vehicle: 'ABC123', description: 'Engine knocking sound', mileage: 45200, status: 'Open' },
    { id: 2, date: '09/10/2023', vehicle: 'XYZ789', description: 'Brakes squeaking', mileage: 31800, status: 'In Progress' },
    { id: 3, date: '08/25/2023', vehicle: 'DEF456', description: 'AC not cooling', mileage: 57900, status: 'Resolved' }
  ],
  maintenance: [
    { id: 1, date: '09/05/2023', vehicle: 'ABC123', service: 'Oil change, filter replacement', cost: 120, mileage: 44800 },
    { id: 2, date: '08/20/2023', vehicle: 'XYZ789', service: 'Tire rotation', cost: 40, mileage: 31200 },
    { id: 3, date: '07/15/2023', vehicle: 'DEF456', service: 'Brake pad replacement', cost: 350, mileage: 56500 }
  ],
  schedule: [
    { id: 1, vehicle: 'ABC123', lastService: '09/05/2023', type: 'Oil Change', nextDate: '03/05/2024', nextMileage: 49800, status: 'On Track' },
    { id: 2, vehicle: 'XYZ789', lastService: '08/20/2023', type: 'Tire Rotation', nextDate: '02/20/2024', nextMileage: 36200, status: 'Due Soon' },
    { id: 3, vehicle: 'DEF456', lastService: '07/15/2023', type: 'Brake Inspection', nextDate: '01/15/2024', nextMileage: 61500, status: 'Due Now' }
  ]
};