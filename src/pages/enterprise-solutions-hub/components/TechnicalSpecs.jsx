import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TechnicalSpecs = ({ solution, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen) return null;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'Info' },
    { id: 'architecture', label: 'Architecture', icon: 'Network' },
    { id: 'integration', label: 'Integration', icon: 'Plug' },
    { id: 'deployment', label: 'Deployment', icon: 'Server' },
    { id: 'compliance', label: 'Compliance', icon: 'Shield' }
  ];

  const technicalData = {
    overview: {
      title: 'Technical Overview',
      content: [
        {
          category: 'Core Technologies',
          items: [
            'Advanced threat detection algorithms with ML/AI integration',
            'Real-time monitoring and automated response systems',
            'Zero-trust architecture implementation',
            'Cloud-native scalable infrastructure'
          ]
        },
        {
          category: 'Performance Metrics',
          items: [
            'Sub-second threat detection and response',
            '99.99% uptime SLA with redundant failover',
            'Scalable to 100,000+ endpoints',
            'Processing capacity: 1M+ events per second'
          ]
        },
        {
          category: 'Security Standards',
          items: [
            'End-to-end encryption (AES-256)',
            'Multi-factor authentication support',
            'Role-based access control (RBAC)',
            'Comprehensive audit logging'
          ]
        }
      ]
    },
    architecture: {
      title: 'System Architecture',
      content: [
        {
          category: 'Core Components',
          items: [
            'Central Management Console - Web-based dashboard for unified control',
            'Security Engine - Real-time threat analysis and response automation',
            'Data Collection Layer - Distributed agents and sensors',
            'Analytics Platform - Machine learning and behavioral analysis'
          ]
        },
        {
          category: 'Infrastructure Requirements',
          items: [
            'Minimum: 16GB RAM, 8 CPU cores, 500GB SSD storage',
            'Recommended: 64GB RAM, 16 CPU cores, 2TB NVMe storage',
            'Network: 1Gbps minimum, 10Gbps recommended',
            'OS Support: Windows Server 2019+, RHEL 8+, Ubuntu 20.04+'
          ]
        },
        {
          category: 'Scalability Design',
          items: [
            'Horizontal scaling with load balancing',
            'Microservices architecture for component independence',
            'Container orchestration with Kubernetes support',
            'Multi-region deployment capabilities'
          ]
        }
      ]
    },
    integration: {
      title: 'Integration Capabilities',
      content: [
        {
          category: 'Enterprise Systems',
          items: [
            'Active Directory / LDAP integration for user management',
            'SIEM platforms (Splunk, QRadar, ArcSight)',
            'Ticketing systems (ServiceNow, Jira, Remedy)',
            'Cloud platforms (AWS, Azure, Google Cloud)'
          ]
        },
        {
          category: 'API & Protocols',
          items: [
            'RESTful APIs with comprehensive documentation',
            'SAML 2.0 and OAuth 2.0 authentication',
            'SNMP v3 for network device monitoring',
            'Syslog and CEF for log aggregation'
          ]
        },
        {
          category: 'Third-party Tools',
          items: [
            'Vulnerability scanners (Nessus, Qualys, Rapid7)',
            'Endpoint protection platforms',
            'Network monitoring solutions',
            'Backup and recovery systems'
          ]
        }
      ]
    },
    deployment: {
      title: 'Deployment Options',
      content: [
        {
          category: 'On-Premises Deployment',
          items: [
            'Complete control over data and infrastructure',
            'Customizable hardware specifications',
            'Air-gapped environments supported',
            'Dedicated support team for implementation'
          ]
        },
        {
          category: 'Cloud Deployment',
          items: [
            'Rapid deployment in 24-48 hours',
            'Auto-scaling based on demand',
            'Multi-region availability',
            'Managed service options available'
          ]
        },
        {
          category: 'Hybrid Solutions',
          items: [
            'Seamless integration between on-prem and cloud',
            'Data residency compliance options',
            'Flexible workload distribution',
            'Unified management interface'
          ]
        }
      ]
    },
    compliance: {
      title: 'Compliance & Certifications',
      content: [
        {
          category: 'Industry Standards',
          items: [
            'ISO 27001:2013 - Information Security Management',
            'SOC 2 Type II - Security, Availability, Confidentiality',
            'NIST Cybersecurity Framework alignment',
            'Common Criteria EAL4+ certification'
          ]
        },
        {
          category: 'Regulatory Compliance',
          items: [
            'GDPR - General Data Protection Regulation',
            'HIPAA - Health Insurance Portability and Accountability Act',
            'PCI DSS - Payment Card Industry Data Security Standard',
            'SOX - Sarbanes-Oxley Act compliance'
          ]
        },
        {
          category: 'Government Standards',
          items: [
            'FedRAMP authorized for government cloud',
            'FISMA compliance for federal agencies',
            'ITAR registration for defense contractors',
            'CJIS compliance for law enforcement'
          ]
        }
      ]
    }
  };

  const currentData = technicalData?.[activeTab];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl shadow-enterprise-lg max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="bg-card border-b border-border p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Technical Specifications</h2>
            <p className="text-muted-foreground">{solution?.title} - Detailed Implementation Guide</p>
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
          {/* Sidebar Navigation */}
          <div className="w-64 bg-muted/20 border-r border-border p-4">
            <nav className="space-y-2">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                    activeTab === tab?.id
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  <Icon name={tab?.icon} size={18} />
                  <span className="font-medium">{tab?.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="max-w-4xl">
              <h3 className="text-xl font-semibold text-foreground mb-6">{currentData?.title}</h3>
              
              <div className="space-y-8">
                {currentData?.content?.map((section, index) => (
                  <div key={index} className="bg-muted/10 rounded-lg p-6 border border-border">
                    <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {section?.category}
                    </h4>
                    <div className="space-y-3">
                      {section?.items?.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-start space-x-3">
                          <div className="w-5 h-5 rounded-full bg-trust-builder/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Icon name="Check" size={12} color="var(--color-trust-builder)" />
                          </div>
                          <p className="text-foreground leading-relaxed">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  variant="outline"
                  iconName="Download"
                  iconPosition="left"
                  iconSize={16}
                >
                  Download Specs
                </Button>
                <Button
                  variant="outline"
                  iconName="FileText"
                  iconPosition="left"
                  iconSize={16}
                >
                  Integration Guide
                </Button>
                <Button
                  variant="default"
                  iconName="Calendar"
                  iconPosition="left"
                  iconSize={16}
                  className="bg-conversion-accent hover:bg-conversion-accent/90"
                >
                  Schedule Technical Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicalSpecs;