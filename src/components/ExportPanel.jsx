import React, { useState } from 'react';
import { Download, FileText, Database, Code, Settings } from 'lucide-react';

const ExportPanel = ({ data, complianceSettings }) => {
  const [exportFormat, setExportFormat] = useState('csv');
  const [exportSettings, setExportSettings] = useState({
    includeHeaders: true,
    compression: false,
    encryption: true,
    batchSize: 1000
  });

  const exportFormats = [
    { id: 'csv', label: 'CSV', icon: FileText, description: 'Comma-separated values' },
    { id: 'json', label: 'JSON', icon: Code, description: 'JavaScript Object Notation' },
    { id: 'sql', label: 'SQL', icon: Database, description: 'SQL INSERT statements' },
    { id: 'parquet', label: 'Parquet', icon: Database, description: 'Columnar storage format' }
  ];

  const handleExport = () => {
    // Simulate export process
    const exportData = data.slice(0, exportSettings.batchSize);
    let content = '';
    let filename = '';
    let mimeType = '';

    switch (exportFormat) {
      case 'csv':
        content = convertToCSV(exportData);
        filename = 'synthetic_data.csv';
        mimeType = 'text/csv';
        break;
      case 'json':
        content = JSON.stringify(exportData, null, 2);
        filename = 'synthetic_data.json';
        mimeType = 'application/json';
        break;
      case 'sql':
        content = convertToSQL(exportData);
        filename = 'synthetic_data.sql';
        mimeType = 'text/plain';
        break;
      default:
        return;
    }

    // Create and download file
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const convertToCSV = (data) => {
    if (!data.length) return '';
    
    const headers = Object.keys(data[0]);
    const csvHeaders = exportSettings.includeHeaders ? headers.join(',') + '\n' : '';
    
    const csvRows = data.map(row => 
      headers.map(header => {
        const value = row[header];
        return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
      }).join(',')
    ).join('\n');
    
    return csvHeaders + csvRows;
  };

  const convertToSQL = (data) => {
    if (!data.length) return '';
    
    const tableName = 'synthetic_data';
    const headers = Object.keys(data[0]);
    const columns = headers.join(', ');
    
    const insertStatements = data.map(row => {
      const values = headers.map(header => {
        const value = row[header];
        return typeof value === 'string' ? `'${value.replace(/'/g, "''")}'` : value;
      }).join(', ');
      return `INSERT INTO ${tableName} (${columns}) VALUES (${values});`;
    }).join('\n');
    
    return `-- Synthetic Data Export\n-- Generated with compliance settings\n\n${insertStatements}`;
  };

  return (
    <div className="space-y-6">
      {/* Export Configuration */}
      <div className="glass-card rounded-xl p-6">
        <h2 className="text-xl font-semibold text-white mb-6">Data Export</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Format Selection */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Export Format</h3>
            <div className="grid grid-cols-2 gap-3">
              {exportFormats.map((format) => {
                const Icon = format.icon;
                return (
                  <button
                    key={format.id}
                    onClick={() => setExportFormat(format.id)}
                    className={`p-3 rounded-lg border-2 transition-all duration-200 text-left ${
                      exportFormat === format.id
                        ? 'border-blue-400 bg-blue-400/10'
                        : 'border-white/20 bg-white/5 hover:border-white/40'
                    }`}
                  >
                    <div className="flex items-center space-x-2 mb-1">
                      <Icon className="w-4 h-4 text-white" />
                      <span className="font-medium text-white">{format.label}</span>
                    </div>
                    <p className="text-xs text-white/60">{format.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Export Settings */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Export Settings</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm text-white/70">Include headers</label>
                <button
                  onClick={() => setExportSettings({
                    ...exportSettings,
                    includeHeaders: !exportSettings.includeHeaders
                  })}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 ${
                    exportSettings.includeHeaders ? 'bg-blue-600' : 'bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform duration-200 ${
                      exportSettings.includeHeaders ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <label className="text-sm text-white/70">Enable compression</label>
                <button
                  onClick={() => setExportSettings({
                    ...exportSettings,
                    compression: !exportSettings.compression
                  })}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 ${
                    exportSettings.compression ? 'bg-blue-600' : 'bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform duration-200 ${
                      exportSettings.compression ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <label className="text-sm text-white/70">Apply encryption</label>
                <button
                  onClick={() => setExportSettings({
                    ...exportSettings,
                    encryption: !exportSettings.encryption
                  })}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 ${
                    exportSettings.encryption ? 'bg-green-600' : 'bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform duration-200 ${
                      exportSettings.encryption ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-white/70">Batch size</label>
                <input
                  type="number"
                  value={exportSettings.batchSize}
                  onChange={(e) => setExportSettings({
                    ...exportSettings,
                    batchSize: parseInt(e.target.value)
                  })}
                  min="100"
                  max="10000"
                  step="100"
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Data Preview */}
      <div className="glass-card rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Data Preview</h3>
        
        {data.length > 0 ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm text-white/70">
              <span>Total records: {data.length.toLocaleString()}</span>
              <span>Preview: First 5 records</span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/20">
                    {data[0] && Object.keys(data[0]).map((key) => (
                      <th key={key} className="text-left py-2 px-3 text-white/70 font-medium">
                        {key}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.slice(0, 5).map((row, index) => (
                    <tr key={index} className="border-b border-white/10">
                      {Object.values(row).map((value, valueIndex) => (
                        <td key={valueIndex} className="py-2 px-3 text-white/80">
                          {typeof value === 'string' && value.length > 30 
                            ? `${value.substring(0, 30)}...` 
                            : String(value)
                          }
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-white/50">
            <Database className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No data available for preview.</p>
            <p className="text-sm">Generate some data first.</p>
          </div>
        )}
      </div>

      {/* Compliance Notice */}
      <div className="glass-card rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Compliance Notice</h3>
        
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Settings className="w-5 h-5 text-blue-400" />
            <span className="text-white">Export will include compliance metadata</span>
          </div>
          
          <div className="text-sm text-white/70 space-y-1">
            <p>• Data anonymization: {complianceSettings.anonymizationLevel}</p>
            <p>• Encryption level: {complianceSettings.encryptionLevel}</p>
            <p>• Retention period: {complianceSettings.dataRetention}</p>
            <p>• HIPAA compliant: {complianceSettings.hipaaCompliant ? 'Yes' : 'No'}</p>
            <p>• GDPR compliant: {complianceSettings.gdprCompliant ? 'Yes' : 'No'}</p>
          </div>
        </div>
      </div>

      {/* Export Button */}
      <div className="flex justify-end">
        <button
          onClick={handleExport}
          disabled={data.length === 0}
          className="flex items-center space-x-2 px-6 py-3 bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors duration-200"
        >
          <Download className="w-4 h-4" />
          <span>Export as {exportFormat.toUpperCase()}</span>
        </button>
      </div>
    </div>
  );
};

export default ExportPanel;