import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ROICalculator = ({ solution, isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    companySize: '',
    currentSpending: '',
    industryType: '',
    complianceNeeds: ''
  });
  const [results, setResults] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const companySizeOptions = [
    { value: 'small', label: '50-200 employees' },
    { value: 'medium', label: '200-1000 employees' },
    { value: 'large', label: '1000-5000 employees' },
    { value: 'enterprise', label: '5000+ employees' }
  ];

  const industryOptions = [
    { value: 'financial', label: 'Financial Services' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'technology', label: 'Technology' },
    { value: 'manufacturing', label: 'Manufacturing' },
    { value: 'retail', label: 'Retail & E-commerce' },
    { value: 'government', label: 'Government' }
  ];

  const complianceOptions = [
    { value: 'basic', label: 'Basic Compliance' },
    { value: 'advanced', label: 'Advanced (SOX, HIPAA)' },
    { value: 'comprehensive', label: 'Comprehensive (All Standards)' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateROI = async () => {
    setIsCalculating(true);
    
    // Simulate calculation delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const baseMultiplier = {
      small: 1,
      medium: 1.5,
      large: 2.5,
      enterprise: 4
    }?.[formData?.companySize] || 1;

    const industryMultiplier = {
      financial: 1.8,
      healthcare: 1.6,
      technology: 1.4,
      manufacturing: 1.2,
      retail: 1.3,
      government: 1.5
    }?.[formData?.industryType] || 1;

    const currentSpending = parseInt(formData?.currentSpending) || 100000;
    const annualSavings = Math.round(currentSpending * 0.35 * baseMultiplier * industryMultiplier);
    const implementationCost = Math.round(currentSpending * 0.15);
    const paybackPeriod = Math.round((implementationCost / (annualSavings / 12)) * 10) / 10;
    const threeYearROI = Math.round(((annualSavings * 3 - implementationCost) / implementationCost) * 100);

    setResults({
      annualSavings,
      implementationCost,
      paybackPeriod,
      threeYearROI,
      riskReduction: Math.round(65 * baseMultiplier * industryMultiplier),
      complianceImprovement: Math.round(80 * (formData?.complianceNeeds === 'comprehensive' ? 1.2 : 1))
    });
    
    setIsCalculating(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl shadow-enterprise-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">ROI Calculator</h2>
            <p className="text-muted-foreground">{solution?.title} - Investment Analysis</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            iconName="X"
            iconSize={20}
            onClick={onClose}
          />
        </div>

        <div className="p-6">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Company Information</h3>
                <div className="space-y-4">
                  <Select
                    label="Company Size"
                    placeholder="Select company size"
                    options={companySizeOptions}
                    value={formData?.companySize}
                    onChange={(value) => handleInputChange('companySize', value)}
                    required
                  />
                  
                  <Input
                    label="Current Annual Security Spending"
                    type="number"
                    placeholder="100000"
                    value={formData?.currentSpending}
                    onChange={(e) => handleInputChange('currentSpending', e?.target?.value)}
                    description="Enter your current annual cybersecurity budget in USD"
                  />
                  
                  <Select
                    label="Industry Type"
                    placeholder="Select your industry"
                    options={industryOptions}
                    value={formData?.industryType}
                    onChange={(value) => handleInputChange('industryType', value)}
                    required
                  />
                  
                  <Select
                    label="Compliance Requirements"
                    placeholder="Select compliance level"
                    options={complianceOptions}
                    value={formData?.complianceNeeds}
                    onChange={(value) => handleInputChange('complianceNeeds', value)}
                    required
                  />
                </div>
              </div>

              <Button
                variant="default"
                fullWidth
                loading={isCalculating}
                iconName="Calculator"
                iconPosition="left"
                iconSize={16}
                onClick={calculateROI}
                disabled={!formData?.companySize || !formData?.industryType || !formData?.complianceNeeds}
                className="bg-conversion-accent hover:bg-conversion-accent/90"
              >
                {isCalculating ? 'Calculating ROI...' : 'Calculate ROI'}
              </Button>
            </div>

            {/* Results */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-foreground">Investment Analysis</h3>
              
              {results ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-trust-builder/5 rounded-lg p-4 border border-trust-builder/20">
                      <div className="flex items-center space-x-2 mb-2">
                        <Icon name="TrendingUp" size={16} color="var(--color-trust-builder)" />
                        <span className="text-sm font-medium text-trust-builder">Annual Savings</span>
                      </div>
                      <div className="text-2xl font-bold text-foreground">
                        ${results?.annualSavings?.toLocaleString()}
                      </div>
                    </div>
                    
                    <div className="bg-conversion-accent/5 rounded-lg p-4 border border-conversion-accent/20">
                      <div className="flex items-center space-x-2 mb-2">
                        <Icon name="Clock" size={16} color="var(--color-conversion-accent)" />
                        <span className="text-sm font-medium text-conversion-accent">Payback Period</span>
                      </div>
                      <div className="text-2xl font-bold text-foreground">
                        {results?.paybackPeriod} months
                      </div>
                    </div>
                    
                    <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
                      <div className="flex items-center space-x-2 mb-2">
                        <Icon name="DollarSign" size={16} color="var(--color-primary)" />
                        <span className="text-sm font-medium text-primary">3-Year ROI</span>
                      </div>
                      <div className="text-2xl font-bold text-foreground">
                        {results?.threeYearROI}%
                      </div>
                    </div>
                    
                    <div className="bg-accent/5 rounded-lg p-4 border border-accent/20">
                      <div className="flex items-center space-x-2 mb-2">
                        <Icon name="Shield" size={16} color="var(--color-accent)" />
                        <span className="text-sm font-medium text-accent">Risk Reduction</span>
                      </div>
                      <div className="text-2xl font-bold text-foreground">
                        {results?.riskReduction}%
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted/30 rounded-lg p-4">
                    <h4 className="font-semibold text-foreground mb-3">Key Benefits</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Implementation Cost</span>
                        <span className="font-medium text-foreground">${results?.implementationCost?.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Compliance Improvement</span>
                        <span className="font-medium text-foreground">{results?.complianceImprovement}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Break-even Point</span>
                        <span className="font-medium text-foreground">{results?.paybackPeriod} months</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <Button
                      variant="outline"
                      iconName="Download"
                      iconPosition="left"
                      iconSize={16}
                      className="flex-1"
                    >
                      Download Report
                    </Button>
                    <Button
                      variant="default"
                      iconName="Calendar"
                      iconPosition="left"
                      iconSize={16}
                      className="flex-1 bg-conversion-accent hover:bg-conversion-accent/90"
                    >
                      Schedule Demo
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="bg-muted/20 rounded-lg p-8 text-center">
                  <Icon name="Calculator" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Fill out the form to calculate your potential ROI and cost savings with {solution?.title}.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ROICalculator;