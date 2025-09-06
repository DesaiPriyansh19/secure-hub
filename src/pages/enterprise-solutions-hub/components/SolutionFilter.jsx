import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const SolutionFilter = ({ filters, onFilterChange, onClearFilters }) => {
  const industryOptions = [
    { value: '', label: 'All Industries' },
    { value: 'financial', label: 'Financial Services' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'technology', label: 'Technology' },
    { value: 'manufacturing', label: 'Manufacturing' },
    { value: 'retail', label: 'Retail & E-commerce' },
    { value: 'government', label: 'Government' }
  ];

  const companySizeOptions = [
    { value: '', label: 'All Company Sizes' },
    { value: 'small', label: 'Small (50-200 employees)' },
    { value: 'medium', label: 'Medium (200-1000 employees)' },
    { value: 'large', label: 'Large (1000-5000 employees)' },
    { value: 'enterprise', label: 'Enterprise (5000+ employees)' }
  ];

  const complianceOptions = [
    { value: '', label: 'All Compliance Types' },
    { value: 'gdpr', label: 'GDPR' },
    { value: 'hipaa', label: 'HIPAA' },
    { value: 'pci', label: 'PCI DSS' },
    { value: 'sox', label: 'SOX' },
    { value: 'iso27001', label: 'ISO 27001' },
    { value: 'fedramp', label: 'FedRAMP' }
  ];

  const deploymentOptions = [
    { value: '', label: 'All Deployment Types' },
    { value: 'cloud', label: 'Cloud' },
    { value: 'onpremise', label: 'On-Premise' },
    { value: 'hybrid', label: 'Hybrid' }
  ];

  const hasActiveFilters = Object.values(filters)?.some(value => value !== '');

  return (
    <div className="bg-card rounded-xl border border-border shadow-enterprise p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon name="Filter" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Filter Solutions</h3>
            <p className="text-sm text-muted-foreground">Find the perfect security solution for your needs</p>
          </div>
        </div>
        
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            iconPosition="left"
            iconSize={16}
            onClick={onClearFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            Clear Filters
          </Button>
        )}
      </div>
      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-4">
        <Select
          label="Industry"
          placeholder="Select industry"
          options={industryOptions}
          value={filters?.industry}
          onChange={(value) => onFilterChange('industry', value)}
          className="mb-0"
        />
        
        <Select
          label="Company Size"
          placeholder="Select company size"
          options={companySizeOptions}
          value={filters?.companySize}
          onChange={(value) => onFilterChange('companySize', value)}
          className="mb-0"
        />
        
        <Select
          label="Compliance Requirements"
          placeholder="Select compliance"
          options={complianceOptions}
          value={filters?.compliance}
          onChange={(value) => onFilterChange('compliance', value)}
          className="mb-0"
        />
        
        <Select
          label="Deployment Type"
          placeholder="Select deployment"
          options={deploymentOptions}
          value={filters?.deployment}
          onChange={(value) => onFilterChange('deployment', value)}
          className="mb-0"
        />
      </div>
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-muted-foreground">Active Filters:</span>
            <div className="flex flex-wrap gap-2">
              {Object.entries(filters)?.map(([key, value]) => {
                if (!value) return null;
                
                const getFilterLabel = (key, value) => {
                  const optionMap = {
                    industry: industryOptions,
                    companySize: companySizeOptions,
                    compliance: complianceOptions,
                    deployment: deploymentOptions
                  };
                  
                  const option = optionMap?.[key]?.find(opt => opt?.value === value);
                  return option?.label || value;
                };

                return (
                  <span
                    key={key}
                    className="inline-flex items-center space-x-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                  >
                    <span>{getFilterLabel(key, value)}</span>
                    <button
                      onClick={() => onFilterChange(key, '')}
                      className="hover:bg-primary/20 rounded-full p-0.5 transition-colors duration-200"
                    >
                      <Icon name="X" size={12} />
                    </button>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SolutionFilter;