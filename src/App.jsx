import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import DataGenerator from './components/DataGenerator';
import CompliancePanel from './components/CompliancePanel';
import ExportPanel from './components/ExportPanel';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [generatedData, setGeneratedData] = useState([]);
  const [complianceSettings, setComplianceSettings] = useState({
    hipaaCompliant: true,
    gdprCompliant: true,
    encryptionLevel: 'AES-256',
    dataRetention: '90 days',
    anonymizationLevel: 'high'
  });

  const handleDataGenerated = (data) => {
    setGeneratedData(data);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard generatedData={generatedData} complianceSettings={complianceSettings} />;
      case 'generator':
        return <DataGenerator onDataGenerated={handleDataGenerated} complianceSettings={complianceSettings} />;
      case 'compliance':
        return <CompliancePanel settings={complianceSettings} onSettingsChange={setComplianceSettings} />;
      case 'export':
        return <ExportPanel data={generatedData} complianceSettings={complianceSettings} />;
      default:
        return <Dashboard generatedData={generatedData} complianceSettings={complianceSettings} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500">
      <div className="min-h-screen backdrop-blur-sm bg-black/10">
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="container mx-auto px-6 py-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;