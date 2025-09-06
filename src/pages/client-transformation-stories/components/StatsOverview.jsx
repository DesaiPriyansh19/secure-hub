import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsOverview = ({ stats }) => {
  const getStatIcon = (type) => {
    const icons = {
      'clients': 'Users',
      'success_rate': 'TrendingUp',
      'avg_improvement': 'Shield',
      'retention': 'Heart',
      'industries': 'Building',
      'certifications': 'Award'
    };
    return icons?.[type] || 'BarChart';
  };

  return (
    <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-8 mb-12 text-white">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-3">Client Success by the Numbers</h2>
        <p className="text-white/80 text-lg max-w-2xl mx-auto">
          Proven results across industries, delivering measurable security improvements and business value
        </p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-6">
        {stats?.map((stat, index) => (
          <div key={index} className="text-center group">
            <div className="w-16 h-16 mx-auto mb-4 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:bg-white/20 transition-all duration-300">
              <Icon 
                name={getStatIcon(stat?.type)} 
                size={28} 
                className="text-white group-hover:scale-110 transition-transform duration-300" 
              />
            </div>
            <div className="text-3xl font-bold mb-1">{stat?.value}</div>
            <div className="text-white/80 text-sm font-medium">{stat?.label}</div>
            {stat?.subtitle && (
              <div className="text-white/60 text-xs mt-1">{stat?.subtitle}</div>
            )}
          </div>
        ))}
      </div>
      {/* Additional Metrics */}
      <div className="mt-8 pt-8 border-t border-white/20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold mb-1">24/7</div>
            <div className="text-white/80 text-sm">Continuous Monitoring</div>
          </div>
          <div>
            <div className="text-2xl font-bold mb-1">&lt;15min</div>
            <div className="text-white/80 text-sm">Average Response Time</div>
          </div>
          <div>
            <div className="text-2xl font-bold mb-1">Zero</div>
            <div className="text-white/80 text-sm">Successful Breaches</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsOverview;