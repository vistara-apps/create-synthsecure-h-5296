import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Users, Database, Shield, TrendingUp } from 'lucide-react';
import StatsCard from './StatsCard';

const Dashboard = ({ generatedData, complianceSettings }) => {
  const stats = [
    {
      title: 'Total Records',
      value: generatedData.length.toLocaleString(),
      icon: Database,
      trend: '+12%',
      color: 'text-blue-400'
    },
    {
      title: 'Data Types',
      value: '4',
      icon: Users,
      trend: '+5%',
      color: 'text-green-400'
    },
    {
      title: 'Compliance Score',
      value: '99.8%',
      icon: Shield,
      trend: '+0.2%',
      color: 'text-purple-400'
    },
    {
      title: 'Generation Speed',
      value: '1.2k/sec',
      icon: TrendingUp,
      trend: '+8%',
      color: 'text-cyan-400'
    }
  ];

  const dataTypeDistribution = [
    { name: 'Healthcare', value: 45, color: '#8884d8' },
    { name: 'Financial', value: 30, color: '#82ca9d' },
    { name: 'Personal', value: 15, color: '#ffc658' },
    { name: 'Technical', value: 10, color: '#ff7c7c' }
  ];

  const generationTrend = [
    { day: 'Mon', records: 1200 },
    { day: 'Tue', records: 1500 },
    { day: 'Wed', records: 1800 },
    { day: 'Thu', records: 2100 },
    { day: 'Fri', records: 2400 },
    { day: 'Sat', records: 1900 },
    { day: 'Sun', records: 1600 }
  ];

  const complianceMetrics = [
    { metric: 'HIPAA', score: 99.9 },
    { metric: 'GDPR', score: 99.7 },
    { metric: 'SOX', score: 98.5 },
    { metric: 'PCI DSS', score: 99.2 }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Generation Trend */}
        <div className="glass-card rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Generation Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={generationTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="day" stroke="rgba(255,255,255,0.7)" />
              <YAxis stroke="rgba(255,255,255,0.7)" />
              <Line type="monotone" dataKey="records" stroke="#8884d8" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Data Type Distribution */}
        <div className="glass-card rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Data Type Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={dataTypeDistribution}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {dataTypeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {dataTypeDistribution.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                ></div>
                <span className="text-sm text-white/70">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance Scores */}
        <div className="glass-card rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Compliance Scores</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={complianceMetrics}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="metric" stroke="rgba(255,255,255,0.7)" />
              <YAxis stroke="rgba(255,255,255,0.7)" domain={[95, 100]} />
              <Bar dataKey="score" fill="#82ca9d" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* System Status */}
        <div className="glass-card rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">System Status</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-white/70">Data Anonymization</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm">Active</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/70">Encryption Engine</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm">Active</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/70">Compliance Monitor</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm">Active</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/70">Audit Logging</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;