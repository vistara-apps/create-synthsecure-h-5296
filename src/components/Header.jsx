import React from 'react';
import { Shield, Database, Settings, Download, BarChart3 } from 'lucide-react';

const Header = ({ activeTab, setActiveTab }) => {
  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'generator', label: 'Data Generator', icon: Database },
    { id: 'compliance', label: 'Compliance', icon: Shield },
    { id: 'export', label: 'Export', icon: Download },
  ];

  return (
    <header className="glass-card border-b border-white/20">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Shield className="w-8 h-8 text-white" />
              <h1 className="text-2xl font-bold text-white">SynthSecure</h1>
            </div>
            <span className="text-sm text-white/70 bg-white/10 px-3 py-1 rounded-full">
              HIPAA/GDPR Compliant
            </span>
          </div>
          
          <nav className="flex items-center space-x-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    activeTab === item.id
                      ? 'bg-white/20 text-white shadow-lg'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;