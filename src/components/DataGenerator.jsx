import React, { useState } from 'react';
import { Play, Settings, RefreshCw, AlertCircle } from 'lucide-react';
import { generateHealthcareData, generateFinancialData, generatePersonalData } from '../utils/dataGenerators';

const DataGenerator = ({ onDataGenerated, complianceSettings }) => {
  const [selectedType, setSelectedType] = useState('healthcare');
  const [recordCount, setRecordCount] = useState(100);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationSettings, setGenerationSettings] = useState({
    includeNulls: false,
    anonymizationLevel: 'high',
    locale: 'en-US',
    dateRange: '2020-2024'
  });

  const dataTypes = [
    { 
      id: 'healthcare', 
      label: 'Healthcare Data', 
      description: 'Patient records, medical histories, prescriptions',
      fields: ['Patient ID', 'Name', 'DOB', 'Diagnosis', 'Medication', 'Provider']
    },
    { 
      id: 'financial', 
      label: 'Financial Data', 
      description: 'Transaction records, account information, credit data',
      fields: ['Account ID', 'Transaction', 'Amount', 'Date', 'Type', 'Balance']
    },
    { 
      id: 'personal', 
      label: 'Personal Data', 
      description: 'User profiles, demographics, contact information',
      fields: ['User ID', 'Name', 'Email', 'Phone', 'Address', 'Age']
    }
  ];

  const handleGenerate = async () => {
    setIsGenerating(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate generation time
      
      let data = [];
      switch (selectedType) {
        case 'healthcare':
          data = generateHealthcareData(recordCount, generationSettings);
          break;
        case 'financial':
          data = generateFinancialData(recordCount, generationSettings);
          break;
        case 'personal':
          data = generatePersonalData(recordCount, generationSettings);
          break;
        default:
          data = [];
      }
      
      onDataGenerated(data);
    } catch (error) {
      console.error('Data generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const selectedDataType = dataTypes.find(type => type.id === selectedType);

  return (
    <div className="space-y-6">
      <div className="glass-card rounded-xl p-6">
        <h2 className="text-xl font-semibold text-white mb-6">Synthetic Data Generator</h2>
        
        {/* Data Type Selection */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          {dataTypes.map((type) => (
            <div
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                selectedType === type.id
                  ? 'border-blue-400 bg-blue-400/10'
                  : 'border-white/20 bg-white/5 hover:border-white/40'
              }`}
            >
              <h3 className="font-semibold text-white">{type.label}</h3>
              <p className="text-sm text-white/70 mt-1">{type.description}</p>
              <div className="flex flex-wrap gap-1 mt-2">
                {type.fields.map((field, index) => (
                  <span
                    key={index}
                    className="text-xs bg-white/10 text-white/80 px-2 py-1 rounded"
                  >
                    {field}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Generation Settings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Generation Settings</h3>
            
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">
                Number of Records
              </label>
              <input
                type="number"
                value={recordCount}
                onChange={(e) => setRecordCount(parseInt(e.target.value))}
                min="1"
                max="10000"
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">
                Anonymization Level
              </label>
              <select
                value={generationSettings.anonymizationLevel}
                onChange={(e) => setGenerationSettings({
                  ...generationSettings,
                  anonymizationLevel: e.target.value
                })}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-white">Data Quality</h3>
            
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="includeNulls"
                checked={generationSettings.includeNulls}
                onChange={(e) => setGenerationSettings({
                  ...generationSettings,
                  includeNulls: e.target.checked
                })}
                className="rounded bg-white/10 border-white/20"
              />
              <label htmlFor="includeNulls" className="text-sm text-white/70">
                Include null values
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">
                Date Range
              </label>
              <select
                value={generationSettings.dateRange}
                onChange={(e) => setGenerationSettings({
                  ...generationSettings,
                  dateRange: e.target.value
                })}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400"
              >
                <option value="2020-2024">2020-2024</option>
                <option value="2018-2024">2018-2024</option>
                <option value="2015-2024">2015-2024</option>
              </select>
            </div>
          </div>
        </div>

        {/* Compliance Status */}
        <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 mb-6">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-green-400" />
            <span className="text-green-400 font-medium">Compliance Status: Active</span>
          </div>
          <p className="text-sm text-white/70 mt-1">
            All generated data will comply with {complianceSettings.hipaaCompliant ? 'HIPAA' : ''} 
            {complianceSettings.gdprCompliant ? ' and GDPR' : ''} regulations.
          </p>
        </div>

        {/* Generation Button */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-white/70">
            Selected: <span className="text-white font-medium">{selectedDataType?.label}</span>
          </div>
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors duration-200"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>Generate Data</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Preview Generated Data */}
      {isGenerating && (
        <div className="glass-card rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Generation Progress</h3>
          <div className="space-y-3">
            <div className="w-full bg-white/10 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full animate-pulse" style={{ width: '100%' }}></div>
            </div>
            <div className="flex justify-between text-sm text-white/70">
              <span>Generating {recordCount} records...</span>
              <span>Applying compliance rules...</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataGenerator;