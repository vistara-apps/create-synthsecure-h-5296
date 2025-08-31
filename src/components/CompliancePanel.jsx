import React from 'react';
import { Shield, Lock, Eye, Clock, AlertTriangle } from 'lucide-react';

const CompliancePanel = ({ settings, onSettingsChange }) => {
  const complianceOptions = [
    {
      id: 'hipaaCompliant',
      title: 'HIPAA Compliance',
      description: 'Health Insurance Portability and Accountability Act',
      icon: Shield,
      required: true
    },
    {
      id: 'gdprCompliant',
      title: 'GDPR Compliance',
      description: 'General Data Protection Regulation',
      icon: Eye,
      required: true
    }
  ];

  const securityOptions = [
    {
      id: 'encryptionLevel',
      title: 'Encryption Level',
      options: ['AES-128', 'AES-256', 'RSA-2048', 'RSA-4096'],
      current: settings.encryptionLevel
    },
    {
      id: 'dataRetention',
      title: 'Data Retention Period',
      options: ['30 days', '60 days', '90 days', '1 year', '2 years'],
      current: settings.dataRetention
    },
    {
      id: 'anonymizationLevel',
      title: 'Anonymization Level',
      options: ['low', 'medium', 'high', 'maximum'],
      current: settings.anonymizationLevel
    }
  ];

  const auditLogs = [
    {
      timestamp: '2024-01-15 14:30:22',
      action: 'Data Generation',
      user: 'admin@company.com',
      status: 'Success',
      details: '1,000 healthcare records generated'
    },
    {
      timestamp: '2024-01-15 14:25:11',
      action: 'Compliance Check',
      user: 'system',
      status: 'Success',
      details: 'HIPAA validation passed'
    },
    {
      timestamp: '2024-01-15 14:20:05',
      action: 'Export Request',
      user: 'user@company.com',
      status: 'Success',
      details: 'CSV export completed'
    }
  ];

  const handleToggle = (id) => {
    onSettingsChange({
      ...settings,
      [id]: !settings[id]
    });
  };

  const handleSelect = (id, value) => {
    onSettingsChange({
      ...settings,
      [id]: value
    });
  };

  return (
    <div className="space-y-6">
      {/* Compliance Standards */}
      <div className="glass-card rounded-xl p-6">
        <h2 className="text-xl font-semibold text-white mb-6">Compliance Standards</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {complianceOptions.map((option) => {
            const Icon = option.icon;
            return (
              <div
                key={option.id}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  settings[option.id]
                    ? 'border-green-400 bg-green-400/10'
                    : 'border-red-400 bg-red-400/10'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <Icon className={`w-6 h-6 mt-1 ${settings[option.id] ? 'text-green-400' : 'text-red-400'}`} />
                    <div>
                      <h3 className="font-semibold text-white">{option.title}</h3>
                      <p className="text-sm text-white/70 mt-1">{option.description}</p>
                      {option.required && (
                        <span className="inline-block mt-2 text-xs bg-orange-500/20 text-orange-400 px-2 py-1 rounded">
                          Required
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleToggle(option.id)}
                    disabled={option.required}
                    className={`ml-4 relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                      settings[option.id] ? 'bg-green-600' : 'bg-gray-600'
                    } ${option.required ? 'opacity-75 cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                        settings[option.id] ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Security Settings */}
      <div className="glass-card rounded-xl p-6">
        <h2 className="text-xl font-semibold text-white mb-6">Security Settings</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {securityOptions.map((option) => (
            <div key={option.id} className="space-y-3">
              <label className="block text-sm font-medium text-white">
                {option.title}
              </label>
              <select
                value={option.current}
                onChange={(e) => handleSelect(option.id, e.target.value)}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400"
              >
                {option.options.map((opt) => (
                  <option key={opt} value={opt} className="bg-gray-800">
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* Privacy Controls */}
      <div className="glass-card rounded-xl p-6">
        <h2 className="text-xl font-semibold text-white mb-6">Privacy Controls</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Data Handling</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-white/70">Automatic data purging</span>
                <span className="text-green-400">Enabled</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-white/70">PII detection</span>
                <span className="text-green-400">Active</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-white/70">Consent tracking</span>
                <span className="text-green-400">Enabled</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Access Controls</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-white/70">Role-based access</span>
                <span className="text-green-400">Active</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-white/70">Multi-factor auth</span>
                <span className="text-green-400">Required</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-white/70">Session timeout</span>
                <span className="text-blue-400">30 min</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Audit Log */}
      <div className="glass-card rounded-xl p-6">
        <h2 className="text-xl font-semibold text-white mb-6">Recent Audit Log</h2>
        
        <div className="space-y-3">
          {auditLogs.map((log, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 text-white/50" />
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-white font-medium">{log.action}</span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      log.status === 'Success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {log.status}
                    </span>
                  </div>
                  <p className="text-sm text-white/70">{log.details}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-white/50">{log.timestamp}</p>
                <p className="text-xs text-white/40">{log.user}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompliancePanel;