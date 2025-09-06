import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const StoryCard = ({ story, onViewDetails }) => {
  const [isExpanded, setIsExpanded] = useState(false);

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

  const getMetricIcon = (type) => {
    const icons = {
      'threat_detection': 'Shield',
      'compliance': 'CheckCircle',
      'cost_savings': 'DollarSign',
      'response_time': 'Clock',
      'incidents': 'AlertTriangle'
    };
    return icons?.[type] || 'TrendingUp';
  };

  return (
    <div className="bg-card rounded-xl shadow-enterprise border border-border overflow-hidden hover:shadow-enterprise-lg transition-all duration-300 group">
      {/* Header Section */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={story?.image}
          alt={`${story?.client} transformation story`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-authority-black/60 via-transparent to-transparent"></div>
        
        {/* Industry Badge */}
        <div className="absolute top-4 left-4">
          <div className="flex items-center space-x-2 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
            <Icon 
              name={getIndustryIcon(story?.industry)} 
              size={16} 
              className="text-primary" 
            />
            <span className="text-sm font-medium text-foreground">{story?.industry}</span>
          </div>
        </div>

        {/* Success Badge */}
        <div className="absolute top-4 right-4">
          <div className="flex items-center space-x-1 bg-trust-builder/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
            <Icon name="CheckCircle" size={16} className="text-white" />
            <span className="text-sm font-medium text-white">Success</span>
          </div>
        </div>

        {/* Client Info */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-bold text-white mb-1">{story?.client}</h3>
          <p className="text-white/80 text-sm">{story?.location}</p>
        </div>
      </div>
      {/* Content Section */}
      <div className="p-6">
        {/* Challenge Overview */}
        <div className="mb-4">
          <h4 className="text-lg font-semibold text-foreground mb-2">Challenge</h4>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {isExpanded ? story?.challenge : `${story?.challenge?.substring(0, 120)}...`}
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {story?.keyMetrics?.slice(0, 4)?.map((metric, index) => (
            <div key={index} className="bg-muted/30 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-1">
                <Icon 
                  name={getMetricIcon(metric?.type)} 
                  size={16} 
                  className="text-primary" 
                />
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  {metric?.label}
                </span>
              </div>
              <div className="flex items-baseline space-x-1">
                <span className="text-lg font-bold text-foreground">{metric?.value}</span>
                <span className="text-xs text-trust-builder font-medium">{metric?.improvement}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Solution Highlights */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-foreground mb-2">Solution Highlights</h4>
          <div className="flex flex-wrap gap-2">
            {story?.solutionHighlights?.slice(0, 3)?.map((highlight, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-md"
              >
                {highlight}
              </span>
            ))}
            {story?.solutionHighlights?.length > 3 && (
              <span className="px-2 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-md">
                +{story?.solutionHighlights?.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Implementation Timeline</span>
            <span className="font-medium text-foreground">{story?.timeline}</span>
          </div>
          <div className="mt-2 bg-muted rounded-full h-2">
            <div className="bg-trust-builder h-2 rounded-full w-full"></div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <Button
            variant="default"
            size="sm"
            iconName="FileText"
            iconPosition="left"
            iconSize={16}
            onClick={() => onViewDetails(story)}
            className="flex-1"
          >
            View Full Story
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
            iconSize={16}
            className="flex-1"
          >
            Download Brief
          </Button>
        </div>

        {/* Expand/Collapse */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full mt-4 flex items-center justify-center space-x-2 text-sm text-primary hover:text-primary/80 transition-colors duration-200"
        >
          <span>{isExpanded ? 'Show Less' : 'Show More'}</span>
          <Icon 
            name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
            size={16}
            className="transition-transform duration-200"
          />
        </button>
      </div>
    </div>
  );
};

export default StoryCard;