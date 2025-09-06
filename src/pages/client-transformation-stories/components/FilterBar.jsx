import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterBar = ({ 
  selectedIndustry, 
  selectedChallenge, 
  sortBy, 
  onIndustryChange, 
  onChallengeChange, 
  onSortChange,
  onClearFilters 
}) => {
  const industries = [
    { value: 'all', label: 'All Industries', icon: 'Building' },
    { value: 'healthcare', label: 'Healthcare', icon: 'Heart' },
    { value: 'financial', label: 'Financial Services', icon: 'Building2' },
    { value: 'manufacturing', label: 'Manufacturing', icon: 'Factory' },
    { value: 'technology', label: 'Technology', icon: 'Cpu' },
    { value: 'retail', label: 'Retail', icon: 'ShoppingBag' },
    { value: 'government', label: 'Government', icon: 'Shield' }
  ];

  const challenges = [
    { value: 'all', label: 'All Challenges', icon: 'Filter' },
    { value: 'breach_prevention', label: 'Data Breach Prevention', icon: 'ShieldAlert' },
    { value: 'compliance', label: 'Compliance Achievement', icon: 'CheckCircle' },
    { value: 'infrastructure', label: 'Infrastructure Modernization', icon: 'Server' },
    { value: 'threat_detection', label: 'Threat Detection', icon: 'Eye' },
    { value: 'incident_response', label: 'Incident Response', icon: 'AlertTriangle' }
  ];

  const sortOptions = [
    { value: 'recent', label: 'Most Recent', icon: 'Clock' },
    { value: 'impact', label: 'Highest Impact', icon: 'TrendingUp' },
    { value: 'industry', label: 'Industry', icon: 'Building' },
    { value: 'timeline', label: 'Implementation Time', icon: 'Calendar' }
  ];

  const hasActiveFilters = selectedIndustry !== 'all' || selectedChallenge !== 'all' || sortBy !== 'recent';

  return (
    <div className="bg-card rounded-xl shadow-enterprise border border-border p-6 mb-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Filter Section */}
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
          {/* Industry Filter */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-foreground">Industry</label>
            <div className="relative">
              <select
                value={selectedIndustry}
                onChange={(e) => onIndustryChange(e?.target?.value)}
                className="appearance-none bg-background border border-border rounded-lg px-4 py-2 pr-10 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent min-w-[180px]"
              >
                {industries?.map((industry) => (
                  <option key={industry?.value} value={industry?.value}>
                    {industry?.label}
                  </option>
                ))}
              </select>
              <Icon 
                name="ChevronDown" 
                size={16} 
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none" 
              />
            </div>
          </div>

          {/* Challenge Filter */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-foreground">Challenge Type</label>
            <div className="relative">
              <select
                value={selectedChallenge}
                onChange={(e) => onChallengeChange(e?.target?.value)}
                className="appearance-none bg-background border border-border rounded-lg px-4 py-2 pr-10 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent min-w-[200px]"
              >
                {challenges?.map((challenge) => (
                  <option key={challenge?.value} value={challenge?.value}>
                    {challenge?.label}
                  </option>
                ))}
              </select>
              <Icon 
                name="ChevronDown" 
                size={16} 
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none" 
              />
            </div>
          </div>

          {/* Sort Filter */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-foreground">Sort By</label>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e?.target?.value)}
                className="appearance-none bg-background border border-border rounded-lg px-4 py-2 pr-10 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent min-w-[160px]"
              >
                {sortOptions?.map((option) => (
                  <option key={option?.value} value={option?.value}>
                    {option?.label}
                  </option>
                ))}
              </select>
              <Icon 
                name="ChevronDown" 
                size={16} 
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none" 
              />
            </div>
          </div>
        </div>

        {/* Actions Section */}
        <div className="flex items-center space-x-3">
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
          
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Filter" size={16} />
            <span>Advanced Filters</span>
          </div>
        </div>
      </div>
      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-foreground">Active Filters:</span>
            
            {selectedIndustry !== 'all' && (
              <div className="flex items-center space-x-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                <Icon name="Building" size={14} />
                <span>{industries?.find(i => i?.value === selectedIndustry)?.label}</span>
                <button
                  onClick={() => onIndustryChange('all')}
                  className="ml-1 hover:bg-primary/20 rounded-full p-0.5"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
            
            {selectedChallenge !== 'all' && (
              <div className="flex items-center space-x-1 bg-accent/10 text-accent px-3 py-1 rounded-full text-sm">
                <Icon name="Filter" size={14} />
                <span>{challenges?.find(c => c?.value === selectedChallenge)?.label}</span>
                <button
                  onClick={() => onChallengeChange('all')}
                  className="ml-1 hover:bg-accent/20 rounded-full p-0.5"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterBar;