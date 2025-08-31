import React from 'react';

const StatsCard = ({ title, value, icon: Icon, trend, color }) => {
  return (
    <div className="glass-card rounded-xl p-6 hover:bg-white/15 transition-all duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white/70 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-white mt-1">{value}</p>
          <p className={`text-sm mt-1 ${color}`}>{trend}</p>
        </div>
        <div className={`p-3 rounded-lg bg-white/10 ${color}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;