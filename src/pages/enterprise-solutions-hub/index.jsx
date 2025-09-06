import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Image from '../../components/AppImage';
import SolutionCard from './components/SolutionCard';
import ROICalculator from './components/ROICalculator';
import TechnicalSpecs from './components/TechnicalSpecs';
import CaseStudyModal from './components/CaseStudyModal';
import SolutionFilter from './components/SolutionFilter';
import QuickAssessment from './components/QuickAssessment';

const EnterpriseSolutionsHub = () => {
  const [selectedSolution, setSelectedSolution] = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [filters, setFilters] = useState({
    industry: '',
    companySize: '',
    compliance: '',
    deployment: ''
  });
  const [filteredSolutions, setFilteredSolutions] = useState([]);

  // Mock solutions data
  const solutions = [
    {
      id: 'information-security',
      title: 'Information Security',
      subtitle: 'Identity & Data Protection',
      description: 'Comprehensive identity management, data protection, and access controls with advanced encryption and zero-trust architecture implementation.',
      icon: 'Shield',
      color: 'bg-primary',
      isPopular: true,
      features: [
        'Multi-factor authentication & SSO',
        'Data loss prevention (DLP)',
        'Identity governance & administration',
        'Privileged access management',
        'Encryption key management',
        'Zero-trust network access'
      ],
      metrics: {
        improvement: '95%',
        label: 'Data Breach Prevention'
      },
      industries: ['financial', 'healthcare', 'government'],
      companySizes: ['medium', 'large', 'enterprise'],
      compliance: ['gdpr', 'hipaa', 'sox', 'iso27001'],
      deployment: ['cloud', 'onpremise', 'hybrid']
    },
    {
      id: 'network-security',
      title: 'Network Security',
      subtitle: 'Perimeter & Traffic Protection',
      description: 'Advanced firewall management, intrusion detection, and network monitoring with real-time threat intelligence and automated response capabilities.',
      icon: 'Network',
      color: 'bg-secondary',
      isPopular: false,
      features: [
        'Next-generation firewall (NGFW)',
        'Intrusion detection & prevention',
        'Network traffic analysis',
        'VPN & secure remote access',
        'Network segmentation',
        'Threat intelligence integration'
      ],
      metrics: {
        improvement: '87%',
        label: 'Network Attack Prevention'
      },
      industries: ['technology', 'manufacturing', 'retail'],
      companySizes: ['small', 'medium', 'large', 'enterprise'],
      compliance: ['pci', 'iso27001', 'fedramp'],
      deployment: ['cloud', 'onpremise', 'hybrid']
    },
    {
      id: 'software-protection',
      title: 'Enterprise Software Protection',
      subtitle: 'Application Security & Code Analysis',
      description: 'Complete application security lifecycle management with code analysis, vulnerability scanning, and runtime application self-protection.',
      icon: 'Code',
      color: 'bg-accent',
      isPopular: false,
      features: [
        'Static & dynamic code analysis',
        'Application vulnerability scanning',
        'Runtime application protection',
        'API security & monitoring',
        'Container security scanning',
        'DevSecOps integration'
      ],
      metrics: {
        improvement: '92%',
        label: 'Application Vulnerability Reduction'
      },
      industries: ['technology', 'financial', 'retail'],
      companySizes: ['medium', 'large', 'enterprise'],
      compliance: ['pci', 'gdpr', 'sox'],
      deployment: ['cloud', 'hybrid']
    },
    {
      id: 'infrastructure-security',
      title: 'Infrastructure Security',
      subtitle: 'Cloud & Endpoint Management',
      description: 'Comprehensive cloud security, server protection, and endpoint management with automated compliance monitoring and incident response.',
      icon: 'Server',
      color: 'bg-conversion-accent',
      isPopular: true,
      features: [
        'Cloud security posture management',
        'Endpoint detection & response',
        'Server hardening & monitoring',
        'Container & Kubernetes security',
        'Infrastructure as code scanning',
        'Compliance automation'
      ],
      metrics: {
        improvement: '89%',
        label: 'Infrastructure Threat Reduction'
      },
      industries: ['technology', 'healthcare', 'financial', 'government'],
      companySizes: ['large', 'enterprise'],
      compliance: ['fedramp', 'hipaa', 'iso27001'],
      deployment: ['cloud', 'hybrid']
    }
  ];

  // Mock case studies data
  const caseStudies = [
    {
      id: 'financial-transformation',
      title: 'Global Bank Security Transformation',
      company: 'SecureBank International',
      industry: 'Financial Services',
      companySize: '15,000+ employees',
      timeline: '8 months',
      location: 'New York, USA',
      companyLogo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=center',
      overview: `SecureBank International, a leading global financial institution, partnered with SecureCore to implement a comprehensive cybersecurity transformation across their entire digital infrastructure. The project involved modernizing legacy security systems, implementing zero-trust architecture, and ensuring compliance with multiple international financial regulations.`,
      challenge: `The bank faced increasing sophisticated cyber threats targeting their customer data and financial transactions. Legacy security systems were creating operational inefficiencies and compliance gaps. With operations across 45 countries, they needed a unified security approach that could scale globally while meeting diverse regulatory requirements.`,
      solutionDescription: `SecureCore implemented a comprehensive security ecosystem combining advanced threat detection, zero-trust network architecture, and automated compliance monitoring. The solution integrated seamlessly with existing banking infrastructure while providing real-time threat intelligence and automated incident response capabilities.`,
      resultsDescription: `The transformation resulted in a 95% reduction in security incidents, 60% faster threat detection, and 100% compliance across all regulatory frameworks. The bank now processes over 10 million secure transactions daily with zero security-related downtime.`,
      stakeholders: [
        { name: 'Michael Chen', role: 'Chief Information Security Officer' },
        { name: 'Sarah Rodriguez', role: 'VP of Risk Management' },
        { name: 'David Thompson', role: 'Head of Compliance' }
      ],
      painPoints: [
        {
          title: 'Legacy System Vulnerabilities',
          description: 'Outdated security infrastructure with multiple unpatched vulnerabilities exposing critical financial data'
        },
        {
          title: 'Regulatory Compliance Gaps',
          description: 'Inconsistent compliance across different jurisdictions creating regulatory risk and potential penalties'
        },
        {
          title: 'Slow Incident Response',
          description: 'Manual security processes resulting in average 4-hour response time to security incidents'
        }
      ],
      financialImpact: '$2.3M annual security costs',
      operationalImpact: '40% IT team time on security issues',
      implementationPhases: [
        {
          title: 'Security Assessment & Planning',
          description: 'Comprehensive audit of existing infrastructure and development of transformation roadmap',
          duration: '6 weeks'
        },
        {
          title: 'Core Infrastructure Deployment',
          description: 'Implementation of next-generation security platforms and zero-trust architecture',
          duration: '12 weeks'
        },
        {
          title: 'Integration & Testing',
          description: 'System integration, security testing, and staff training programs',
          duration: '8 weeks'
        },
        {
          title: 'Go-Live & Optimization',
          description: 'Production deployment, monitoring setup, and performance optimization',
          duration: '6 weeks'
        }
      ],
      technologies: [
        'Zero-Trust Architecture',
        'AI-Powered Threat Detection',
        'Automated Compliance Monitoring',
        'Advanced Encryption',
        'Multi-Factor Authentication',
        'Real-time Analytics'
      ],
      metrics: [
        {
          icon: 'TrendingDown',
          value: '95%',
          label: 'Reduction in Security Incidents',
          description: 'Dramatic decrease in successful cyber attacks and security breaches'
        },
        {
          icon: 'Clock',
          value: '60%',
          label: 'Faster Threat Detection',
          description: 'Improved response time from 4 hours to 1.5 hours average'
        },
        {
          icon: 'Shield',
          value: '100%',
          label: 'Compliance Achievement',
          description: 'Full compliance across all regulatory frameworks in 45 countries'
        },
        {
          icon: 'DollarSign',
          value: '$1.8M',
          label: 'Annual Cost Savings',
          description: 'Reduced security operational costs and eliminated compliance penalties'
        }
      ],
      testimonial: {
        quote: 'SecureCore transformed our entire security posture. We went from reactive firefighting to proactive threat prevention. The ROI was evident within the first quarter, and our customers now have complete confidence in our security capabilities.',
        author: 'Michael Chen',
        role: 'Chief Information Security Officer, SecureBank International'
      }
    }
  ];

  // Filter solutions based on current filters
  useEffect(() => {
    let filtered = solutions;

    if (filters?.industry) {
      filtered = filtered?.filter(solution => 
        solution?.industries?.includes(filters?.industry)
      );
    }

    if (filters?.companySize) {
      filtered = filtered?.filter(solution => 
        solution?.companySizes?.includes(filters?.companySize)
      );
    }

    if (filters?.compliance) {
      filtered = filtered?.filter(solution => 
        solution?.compliance?.includes(filters?.compliance)
      );
    }

    if (filters?.deployment) {
      filtered = filtered?.filter(solution => 
        solution?.deployment?.includes(filters?.deployment)
      );
    }

    setFilteredSolutions(filtered);
  }, [filters]);

  // Initialize with all solutions
  useEffect(() => {
    setFilteredSolutions(solutions);
  }, []);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      industry: '',
      companySize: '',
      compliance: '',
      deployment: ''
    });
  };

  const handleExploreSolution = (solution) => {
    setSelectedSolution(solution);
    setActiveModal('roi');
  };

  const handleViewCaseStudy = (caseStudy) => {
    setSelectedCaseStudy(caseStudy);
    setActiveModal('caseStudy');
  };

  const closeModal = () => {
    setActiveModal(null);
    setSelectedSolution(null);
    setSelectedCaseStudy(null);
  };

  return (
    <>
      <Helmet>
        <title>Enterprise Solutions Hub - SecureCore Enterprise</title>
        <meta name="description" content="Comprehensive cybersecurity solutions for enterprise organizations. Explore our Information Security, Network Security, Software Protection, and Infrastructure Security offerings." />
        <meta name="keywords" content="enterprise security, cybersecurity solutions, information security, network security, software protection, infrastructure security" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <section className="pt-24 pb-16 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Icon name="Shield" size={16} />
                <span>Enterprise Security Solutions</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
                Complete Security
                <span className="block text-primary">Ecosystem</span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                Discover comprehensive cybersecurity solutions designed for enterprise environments. 
                From information security to infrastructure protection, find the perfect fit for your organization's needs.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Button
                  variant="default"
                  size="lg"
                  iconName="Search"
                  iconPosition="left"
                  iconSize={20}
                  className="bg-conversion-accent hover:bg-conversion-accent/90"
                >
                  Explore Solutions
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Calculator"
                  iconPosition="left"
                  iconSize={20}
                >
                  ROI Calculator
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-4 gap-8 mb-16">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground">Enterprise Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime SLA</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <div className="text-sm text-muted-foreground">Security Monitoring</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">95%</div>
                <div className="text-sm text-muted-foreground">Threat Prevention</div>
              </div>
            </div>
          </div>
        </section>

        {/* Solution Filters */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <SolutionFilter
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
            />

            {/* Solutions Grid */}
            <div className="mb-16">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-semibold text-foreground mb-2">Security Solutions</h2>
                  <p className="text-muted-foreground">
                    {filteredSolutions?.length} solution{filteredSolutions?.length !== 1 ? 's' : ''} found
                  </p>
                </div>
              </div>

              {filteredSolutions?.length > 0 ? (
                <div className="grid lg:grid-cols-2 gap-8">
                  {filteredSolutions?.map((solution) => (
                    <SolutionCard
                      key={solution?.id}
                      solution={solution}
                      onExplore={handleExploreSolution}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-muted/20 flex items-center justify-center mx-auto mb-4">
                    <Icon name="Search" size={32} color="var(--color-muted-foreground)" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">No Solutions Found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your filters to find the perfect security solution for your needs.
                  </p>
                  <Button
                    variant="outline"
                    iconName="RotateCcw"
                    iconPosition="left"
                    iconSize={16}
                    onClick={handleClearFilters}
                  >
                    Clear All Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Quick Assessment */}
        <section className="py-16 bg-muted/20">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-semibold text-foreground mb-4">
                Get Your Security Assessment
              </h2>
              <p className="text-muted-foreground">
                Take our quick assessment to receive personalized security recommendations for your organization.
              </p>
            </div>
            
            <QuickAssessment />
          </div>
        </section>

        {/* Success Stories */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-semibold text-foreground mb-4">
                Client Success Stories
              </h2>
              <p className="text-muted-foreground">
                See how organizations like yours have transformed their security posture with SecureCore.
              </p>
            </div>

            <div className="grid lg:grid-cols-1 gap-8">
              {caseStudies?.map((caseStudy) => (
                <div
                  key={caseStudy?.id}
                  className="bg-card rounded-xl border border-border shadow-enterprise hover:shadow-enterprise-lg transition-all duration-300 p-8 group cursor-pointer"
                  onClick={() => handleViewCaseStudy(caseStudy)}
                >
                  <div className="flex items-start space-x-6">
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                      <Image
                        src={caseStudy?.companyLogo}
                        alt={`${caseStudy?.company} logo`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300 mb-2">
                            {caseStudy?.title}
                          </h3>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span>{caseStudy?.company}</span>
                            <span>•</span>
                            <span>{caseStudy?.industry}</span>
                            <span>•</span>
                            <span>{caseStudy?.companySize}</span>
                          </div>
                        </div>
                        <Icon 
                          name="ArrowRight" 
                          size={20} 
                          className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" 
                        />
                      </div>
                      
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {caseStudy?.overview?.substring(0, 200)}...
                      </p>
                      
                      <div className="grid md:grid-cols-3 gap-4">
                        {caseStudy?.metrics?.slice(0, 3)?.map((metric, index) => (
                          <div key={index} className="bg-muted/10 rounded-lg p-4">
                            <div className="text-2xl font-bold text-primary mb-1">{metric?.value}</div>
                            <div className="text-sm text-muted-foreground">{metric?.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary to-secondary">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6">
              <Icon name="Shield" size={32} color="white" />
            </div>
            
            <h2 className="text-3xl font-semibold text-white mb-4">
              Ready to Transform Your Security?
            </h2>
            <p className="text-white/90 text-lg mb-8">
              Get started with a comprehensive security assessment and discover how SecureCore can protect your enterprise.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button
                variant="secondary"
                size="lg"
                iconName="Calendar"
                iconPosition="left"
                iconSize={20}
                className="bg-white text-primary hover:bg-white/90"
              >
                Schedule Demo
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Phone"
                iconPosition="left"
                iconSize={20}
                className="border-white text-white hover:bg-white/10"
              >
                Contact Sales
              </Button>
            </div>
          </div>
        </section>

        {/* Modals */}
        <ROICalculator
          solution={selectedSolution}
          isOpen={activeModal === 'roi'}
          onClose={closeModal}
        />
        
        <TechnicalSpecs
          solution={selectedSolution}
          isOpen={activeModal === 'specs'}
          onClose={closeModal}
        />
        
        <CaseStudyModal
          caseStudy={selectedCaseStudy}
          isOpen={activeModal === 'caseStudy'}
          onClose={closeModal}
        />
      </div>
    </>
  );
};

export default EnterpriseSolutionsHub;