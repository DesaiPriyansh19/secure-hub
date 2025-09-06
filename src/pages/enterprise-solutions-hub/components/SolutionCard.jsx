import React from 'react';

import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SolutionCard = ({ solution, onExplore }) => {
  const { id, title, subtitle, description, features, metrics, icon, color, isPopular } = solution;

  return (
    <div className={`relative bg-card rounded-xl border border-border shadow-enterprise hover:shadow-enterprise-lg transition-all duration-300 group overflow-hidden ${isPopular ? 'ring-2 ring-primary/20' : ''}`}>
      {isPopular && (
        <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
          Most Popular
        </div>
      )}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color} group-hover:scale-110 transition-transform duration-300`}>
            <Icon name={icon} size={24} color="white" />
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-foreground">{metrics?.improvement}</div>
            <div className="text-xs text-muted-foreground">{metrics?.label}</div>
          </div>
        </div>

        <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        <p className="text-sm text-accent font-medium mb-3">{subtitle}</p>
        <p className="text-muted-foreground text-sm leading-relaxed mb-6">{description}</p>

        <div className="space-y-3 mb-6">
          {features?.slice(0, 3)?.map((feature, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-5 h-5 rounded-full bg-trust-builder/10 flex items-center justify-center flex-shrink-0">
                <Icon name="Check" size={12} color="var(--color-trust-builder)" />
              </div>
              <span className="text-sm text-foreground">{feature}</span>
            </div>
          ))}
        </div>

        <div className="flex space-x-3">
          <Button
            variant="outline"
            size="sm"
            iconName="FileText"
            iconPosition="left"
            iconSize={16}
            className="flex-1"
          >
            Learn More
          </Button>
          <Button
            variant="default"
            size="sm"
            iconName="ArrowRight"
            iconPosition="right"
            iconSize={16}
            className="flex-1 bg-conversion-accent hover:bg-conversion-accent/90"
            onClick={() => onExplore(solution)}
          >
            Explore
          </Button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
};

export default SolutionCard;