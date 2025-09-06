import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const IndustryShowcase = ({ industries, onIndustrySelect }) => {
  const [hoveredIndustry, setHoveredIndustry] = useState(null);

  const getIndustryIcon = (industry) => {
    const icons = {
      'Healthcare': 'Heart',
      'Financial Services': 'Building2',
      'Manufacturing': 'Factory',
      'Technology': 'Cpu',
      'Retail': 'ShoppingBag',
      'Government': 'Shield'
    };
    return icons?.[industry] || 'Building';
  };

  return (
    <div className="mb-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-4">Success Across Industries</h2>
        <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
          From healthcare to financial services, our security solutions deliver measurable results across diverse industry verticals
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {industries?.map((industry, index) => (
          <div
            key={index}
            className="group cursor-pointer"
            onClick={() => onIndustrySelect(industry?.name?.toLowerCase()?.replace(' ', '_'))}
            onMouseEnter={() => setHoveredIndustry(index)}
            onMouseLeave={() => setHoveredIndustry(null)}
          >
            <div className="relative bg-card rounded-xl shadow-enterprise border border-border overflow-hidden hover:shadow-enterprise-lg transition-all duration-300 group-hover:scale-105">
              {/* Background Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={industry?.image}
                  alt={`${industry?.name} security solutions`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-authority-black/70 via-authority-black/20 to-transparent"></div>
                
                {/* Industry Icon */}
                <div className="absolute top-4 left-4">
                  <div className="w-12 h-12 bg-background/90 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Icon 
                      name={getIndustryIcon(industry?.name)} 
                      size={24} 
                      className="text-primary" 
                    />
                  </div>
                </div>

                {/* Client Count Badge */}
                <div className="absolute top-4 right-4">
                  <div className="bg-trust-builder/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-white text-sm font-medium">{industry?.clientCount} Clients</span>
                  </div>
                </div>

                {/* Industry Title */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white mb-1">{industry?.name}</h3>
                  <p className="text-white/80 text-sm">{industry?.description}</p>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6">
                {/* Key Challenges */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-foreground mb-2 uppercase tracking-wide">
                    Common Challenges
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {industry?.challenges?.slice(0, 3)?.map((challenge, idx) => (
                      <span 
                        key={idx}
                        className="px-2 py-1 bg-warning/10 text-warning text-xs font-medium rounded-md"
                      >
                        {challenge}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Success Metrics */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {industry?.successMetrics?.map((metric, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-lg font-bold text-foreground">{metric?.value}</div>
                      <div className="text-xs text-muted-foreground">{metric?.label}</div>
                    </div>
                  ))}
                </div>

                {/* Solutions */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-foreground mb-2 uppercase tracking-wide">
                    Key Solutions
                  </h4>
                  <div className="space-y-2">
                    {industry?.solutions?.slice(0, 3)?.map((solution, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <Icon name="CheckCircle" size={14} className="text-trust-builder" />
                        <span className="text-sm text-muted-foreground">{solution}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hover Effect Content */}
                <div className={`transition-all duration-300 ${
                  hoveredIndustry === index ? 'opacity-100 max-h-20' : 'opacity-0 max-h-0'
                } overflow-hidden`}>
                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-primary">View Case Studies</span>
                      <Icon name="ArrowRight" size={16} className="text-primary" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Call to Action */}
      <div className="text-center mt-8">
        <p className="text-muted-foreground mb-4">
          Don't see your industry? We've successfully secured organizations across 20+ sectors.
        </p>
        <button className="text-primary hover:text-primary/80 font-medium transition-colors duration-200">
          Explore All Industries →
        </button>
      </div>
    </div>
  );
};

export default IndustryShowcase;