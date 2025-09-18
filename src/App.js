import { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TabNavigation from './components/TabNavigation';
import VehicleList from './components/VehicleList';
import IssuesLog from './components/IssuesLog';
import MaintenanceRecords from './components/MaintenanceRecords';
import ServiceSchedule from './components/ServiceSchedule';
import AddVehicleModal from './components/AddVehicleModel';
import { sampleData } from './data/sampleData';

function App() {
  const [activeTab, setActiveTab] = useState('vehicles');
  const [modalOpen, setModalOpen] = useState(false);
  const [data, setData] = useState(sampleData);

  const handleAddVehicle = (newVehicle) => {
    setData(prev => ({
      ...prev,
      vehicles: [...prev.vehicles, newVehicle]
    }));
  };

  const renderActiveTab = () => {
    switch(activeTab) {
      case 'vehicles':
        return <VehicleList vehicles={data.vehicles} onAddVehicle={() => setModalOpen(true)} />;
      case 'issues':
        return <IssuesLog issues={data.issues} />;
      case 'maintenance':
        return <MaintenanceRecords maintenance={data.maintenance} />;
      case 'schedule':
        return <ServiceSchedule schedule={data.schedule} />;
      default:
        return <VehicleList vehicles={data.vehicles} onAddVehicle={() => setModalOpen(true)} />;
    }
  };

  return (
    <div className="container">
      <Header />
      <Dashboard data={data} />
      
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      {renderActiveTab()}
      
      <AddVehicleModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        onAddVehicle={handleAddVehicle}
      />
    </div>
  );
}

export default App;