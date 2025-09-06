import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const CaseStudyModal = ({ caseStudy, isOpen, onClose }) => {
  const [activeSection, setActiveSection] = useState('overview');

  if (!isOpen || !caseStudy) return null;

  const sections = [
    { id: 'overview', label: 'Overview', icon: 'Eye' },
    { id: 'challenge', label: 'Challenge', icon: 'AlertTriangle' },
    { id: 'solution', label: 'Solution', icon: 'Lightbulb' },
    { id: 'results', label: 'Results', icon: 'TrendingUp' }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl shadow-enterprise-lg max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="bg-card border-b border-border p-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-lg overflow-hidden">
              <Image
                src={caseStudy?.companyLogo}
                alt={`${caseStudy?.company} logo`}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-foreground">{caseStudy?.title}</h2>
              <p className="text-muted-foreground">{caseStudy?.company} • {caseStudy?.industry}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            iconName="X"
            iconSize={20}
            onClick={onClose}
          />
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Navigation Tabs */}
          <div className="w-48 bg-muted/20 border-r border-border p-4">
            <nav className="space-y-2">
              {sections?.map((section) => (
                <button
                  key={section?.id}
                  onClick={() => setActiveSection(section?.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                    activeSection === section?.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  <Icon name={section?.icon} size={16} />
                  <span className="text-sm font-medium">{section?.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeSection === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Project Overview</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{caseStudy?.overview}</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-muted/10 rounded-lg p-4 border border-border">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="Building" size={16} color="var(--color-primary)" />
                      <span className="text-sm font-medium text-primary">Company Size</span>
                    </div>
                    <div className="text-lg font-semibold text-foreground">{caseStudy?.companySize}</div>
                  </div>
                  
                  <div className="bg-muted/10 rounded-lg p-4 border border-border">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="Clock" size={16} color="var(--color-accent)" />
                      <span className="text-sm font-medium text-accent">Timeline</span>
                    </div>
                    <div className="text-lg font-semibold text-foreground">{caseStudy?.timeline}</div>
                  </div>
                  
                  <div className="bg-muted/10 rounded-lg p-4 border border-border">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="MapPin" size={16} color="var(--color-secondary)" />
                      <span className="text-sm font-medium text-secondary">Location</span>
                    </div>
                    <div className="text-lg font-semibold text-foreground">{caseStudy?.location}</div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-3">Key Stakeholders</h4>
                  <div className="space-y-3">
                    {caseStudy?.stakeholders?.map((stakeholder, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Icon name="User" size={16} color="var(--color-primary)" />
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{stakeholder?.name}</div>
                          <div className="text-sm text-muted-foreground">{stakeholder?.role}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'challenge' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Business Challenge</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{caseStudy?.challenge}</p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-4">Key Pain Points</h4>
                  <div className="space-y-4">
                    {caseStudy?.painPoints?.map((point, index) => (
                      <div key={index} className="flex items-start space-x-3 p-4 bg-warning/5 rounded-lg border border-warning/20">
                        <div className="w-6 h-6 rounded-full bg-warning/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon name="AlertTriangle" size={14} color="var(--color-warning)" />
                        </div>
                        <div>
                          <h5 className="font-medium text-foreground mb-1">{point?.title}</h5>
                          <p className="text-sm text-muted-foreground">{point?.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-muted/10 rounded-lg p-6 border border-border">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Impact Assessment</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Financial Impact</span>
                      <div className="text-lg font-semibold text-warning">{caseStudy?.financialImpact}</div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Operational Impact</span>
                      <div className="text-lg font-semibold text-warning">{caseStudy?.operationalImpact}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'solution' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Solution Implementation</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{caseStudy?.solutionDescription}</p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-4">Implementation Phases</h4>
                  <div className="space-y-4">
                    {caseStudy?.implementationPhases?.map((phase, index) => (
                      <div key={index} className="flex items-start space-x-4">
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold text-sm flex-shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <h5 className="font-medium text-foreground mb-1">{phase?.title}</h5>
                          <p className="text-sm text-muted-foreground mb-2">{phase?.description}</p>
                          <div className="text-xs text-accent font-medium">{phase?.duration}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-muted/10 rounded-lg p-6 border border-border">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Technologies Deployed</h4>
                  <div className="flex flex-wrap gap-2">
                    {caseStudy?.technologies?.map((tech, index) => (
                      <span key={index} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'results' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Measurable Results</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{caseStudy?.resultsDescription}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {caseStudy?.metrics?.map((metric, index) => (
                    <div key={index} className="bg-trust-builder/5 rounded-lg p-6 border border-trust-builder/20">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-trust-builder/20 flex items-center justify-center">
                          <Icon name={metric?.icon} size={20} color="var(--color-trust-builder)" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-foreground">{metric?.value}</div>
                          <div className="text-sm text-muted-foreground">{metric?.label}</div>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{metric?.description}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-muted/10 rounded-lg p-6 border border-border">
                  <h4 className="text-lg font-semibold text-foreground mb-4">Client Testimonial</h4>
                  <blockquote className="text-muted-foreground italic leading-relaxed mb-4">
                    "{caseStudy?.testimonial?.quote}"
                  </blockquote>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon name="User" size={20} color="var(--color-primary)" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{caseStudy?.testimonial?.author}</div>
                      <div className="text-sm text-muted-foreground">{caseStudy?.testimonial?.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-4 pt-6 border-t border-border">
              <Button
                variant="outline"
                iconName="Download"
                iconPosition="left"
                iconSize={16}
              >
                Download Case Study
              </Button>
              <Link to="/client-transformation-stories">
                <Button
                  variant="outline"
                  iconName="ExternalLink"
                  iconPosition="left"
                  iconSize={16}
                >
                  View All Stories
                </Button>
              </Link>
              <Button
                variant="default"
                iconName="Calendar"
                iconPosition="left"
                iconSize={16}
                className="bg-conversion-accent hover:bg-conversion-accent/90"
              >
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyModal;