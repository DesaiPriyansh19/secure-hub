import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const StoryDetailModal = ({ story, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen || !story) return null;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'FileText' },
    { id: 'implementation', label: 'Implementation', icon: 'Settings' },
    { id: 'results', label: 'Results', icon: 'TrendingUp' },
    { id: 'testimonial', label: 'Testimonial', icon: 'Quote' }
  ];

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
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-authority-black/50 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      {/* Modal */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-background rounded-2xl shadow-enterprise-lg border border-border w-full max-w-4xl max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="relative h-64 overflow-hidden">
            <Image
              src={story?.image}
              alt={`${story?.client} transformation story`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-authority-black/80 via-authority-black/20 to-transparent"></div>
            
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-background transition-colors duration-200"
            >
              <Icon name="X" size={20} className="text-foreground" />
            </button>

            {/* Header Content */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-center space-x-3 mb-3">
                <div className="flex items-center space-x-2 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <Icon name="Building" size={16} className="text-primary" />
                  <span className="text-sm font-medium text-foreground">{story?.industry}</span>
                </div>
                <div className="flex items-center space-x-1 bg-trust-builder/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <Icon name="CheckCircle" size={16} className="text-white" />
                  <span className="text-sm font-medium text-white">Completed</span>
                </div>
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">{story?.client}</h2>
              <p className="text-white/80">{story?.location} • {story?.timeline}</p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="border-b border-border bg-card">
            <div className="flex space-x-0 px-6">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-4 py-4 text-sm font-medium border-b-2 transition-colors duration-200 ${
                    activeTab === tab?.id
                      ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 max-h-96 overflow-y-auto">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Challenge */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Security Challenge</h3>
                  <p className="text-muted-foreground leading-relaxed">{story?.challenge}</p>
                </div>

                {/* Solution Overview */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Solution Overview</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">{story?.solutionOverview}</p>
                  <div className="flex flex-wrap gap-2">
                    {story?.solutionHighlights?.map((highlight, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-md"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Metrics Grid */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Key Improvements</h3>
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    {story?.keyMetrics?.map((metric, index) => (
                      <div key={index} className="bg-muted/30 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <Icon 
                            name={getMetricIcon(metric?.type)} 
                            size={20} 
                            className="text-primary" 
                          />
                          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                            {metric?.label}
                          </span>
                        </div>
                        <div className="flex items-baseline space-x-2">
                          <span className="text-2xl font-bold text-foreground">{metric?.value}</span>
                          <span className="text-sm text-trust-builder font-medium">{metric?.improvement}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'implementation' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Implementation Timeline</h3>
                  <div className="space-y-4">
                    {story?.implementationPhases?.map((phase, index) => (
                      <div key={index} className="flex space-x-4">
                        <div className="flex flex-col items-center">
                          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-medium">{index + 1}</span>
                          </div>
                          {index < story?.implementationPhases?.length - 1 && (
                            <div className="w-0.5 h-12 bg-border mt-2"></div>
                          )}
                        </div>
                        <div className="flex-1 pb-8">
                          <h4 className="font-semibold text-foreground mb-1">{phase?.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{phase?.duration}</p>
                          <p className="text-muted-foreground">{phase?.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'results' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Measurable Results</h3>
                  <div className="grid gap-6">
                    {story?.detailedResults?.map((result, index) => (
                      <div key={index} className="bg-muted/20 rounded-lg p-4">
                        <div className="flex items-start space-x-3">
                          <div className="w-10 h-10 bg-trust-builder/10 rounded-lg flex items-center justify-center">
                            <Icon name="TrendingUp" size={20} className="text-trust-builder" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-foreground mb-2">{result?.category}</h4>
                            <p className="text-muted-foreground mb-3">{result?.description}</p>
                            <div className="flex items-center space-x-4">
                              <div className="text-2xl font-bold text-trust-builder">{result?.improvement}</div>
                              <div className="text-sm text-muted-foreground">{result?.metric}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'testimonial' && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden">
                    <Image
                      src={story?.testimonial?.avatar}
                      alt={story?.testimonial?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{story?.testimonial?.name}</h3>
                  <p className="text-muted-foreground">{story?.testimonial?.title}</p>
                  <p className="text-sm text-muted-foreground">{story?.client}</p>
                </div>

                <div className="bg-muted/20 rounded-lg p-6">
                  <Icon name="Quote" size={32} className="text-primary mb-4" />
                  <blockquote className="text-foreground leading-relaxed text-lg italic">
                    "{story?.testimonial?.quote}"
                  </blockquote>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {story?.testimonial?.highlights?.map((highlight, index) => (
                    <div key={index} className="text-center p-4 bg-card rounded-lg border border-border">
                      <Icon name="Star" size={20} className="text-warning mx-auto mb-2" />
                      <p className="text-sm font-medium text-foreground">{highlight}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-border p-6 bg-card">
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
              <div className="text-sm text-muted-foreground">
                Case study completed in {story?.timeline}
              </div>
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Download"
                  iconPosition="left"
                  iconSize={16}
                >
                  Download PDF
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  iconName="MessageCircle"
                  iconPosition="left"
                  iconSize={16}
                >
                  Discuss Similar Project
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoryDetailModal;