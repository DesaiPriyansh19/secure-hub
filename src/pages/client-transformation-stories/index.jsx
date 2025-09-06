import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import StoryCard from './components/StoryCard';
import FilterBar from './components/FilterBar';
import StoryDetailModal from './components/StoryDetailModal';
import StatsOverview from './components/StatsOverview';
import IndustryShowcase from './components/IndustryShowcase';

const ClientTransformationStories = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [selectedChallenge, setSelectedChallenge] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [selectedStory, setSelectedStory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filteredStories, setFilteredStories] = useState([]);

  // Mock data for client transformation stories
  const transformationStories = [
    {
      id: 1,
      client: "MedCore Healthcare Systems",
      industry: "Healthcare",
      location: "Chicago, IL",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop",
      challenge: `MedCore faced critical HIPAA compliance gaps with legacy systems exposing patient data across 15 facilities. Multiple security incidents threatened their reputation and regulatory standing, requiring immediate comprehensive security overhaul.`,
      solutionOverview: `Implemented end-to-end healthcare security framework including network segmentation, advanced threat detection, and comprehensive compliance monitoring across all facilities.`,
      solutionHighlights: ["HIPAA Compliance Framework", "Network Segmentation", "Advanced Threat Detection", "24/7 SOC Monitoring", "Staff Security Training"],
      timeline: "8 months",
      keyMetrics: [
        { type: "compliance", label: "HIPAA Compliance", value: "100%", improvement: "↑45%" },
        { type: "threat_detection", label: "Threat Detection", value: "99.8%", improvement: "↑78%" },
        { type: "response_time", label: "Response Time", value: "12min", improvement: "↓85%" },
        { type: "incidents", label: "Security Incidents", value: "0", improvement: "↓100%" }
      ],
      implementationPhases: [
        {
          title: "Security Assessment & Planning",
          duration: "4 weeks",
          description: "Comprehensive security audit across all facilities and systems to identify vulnerabilities and compliance gaps."
        },
        {
          title: "Infrastructure Hardening",
          duration: "12 weeks",
          description: "Network segmentation, endpoint protection deployment, and legacy system security upgrades."
        },
        {
          title: "Compliance Implementation",
          duration: "8 weeks",
          description: "HIPAA compliance framework deployment with policy updates and staff training programs."
        },
        {
          title: "Monitoring & Optimization",
          duration: "8 weeks",
          description: "24/7 SOC setup, threat detection tuning, and ongoing security optimization."
        }
      ],
      detailedResults: [
        {
          category: "Compliance Achievement",
          description: "Achieved full HIPAA compliance across all facilities with zero compliance violations in 12 months post-implementation.",
          improvement: "100%",
          metric: "Compliance Score"
        },
        {
          category: "Threat Prevention",
          description: "Advanced threat detection prevented 847 potential security incidents including 23 advanced persistent threats.",
          improvement: "847",
          metric: "Threats Blocked"
        },
        {
          category: "Operational Efficiency",
          description: "Reduced security incident response time from 2 hours to 12 minutes through automated detection and response.",
          improvement: "85%",
          metric: "Time Reduction"
        }
      ],
      testimonial: {
        name: "Dr. Sarah Mitchell",
        title: "Chief Information Security Officer",
        avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face",
        quote: "SecureCore transformed our security posture completely. We went from constant compliance concerns to being a model for healthcare security. Their team understood our unique challenges and delivered solutions that actually work in a healthcare environment.",
        highlights: ["Zero Security Incidents", "Full HIPAA Compliance", "Staff Confidence Improved"]
      }
    },
    {
      id: 2,
      client: "FinTech Solutions Inc",
      industry: "Financial Services",
      location: "New York, NY",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop",
      challenge: `Growing fintech company struggled with PCI DSS compliance and sophisticated financial fraud attempts. Legacy payment processing systems created vulnerabilities that threatened customer trust and regulatory approval for expansion.`,
      solutionOverview: `Deployed comprehensive financial security architecture with real-time fraud detection, PCI DSS compliance framework, and advanced encryption for payment processing systems.`,
      solutionHighlights: ["PCI DSS Compliance", "Real-time Fraud Detection", "Payment Security", "Risk Management", "Regulatory Reporting"],
      timeline: "6 months",
      keyMetrics: [
        { type: "compliance", label: "PCI DSS Compliance", value: "Level 1", improvement: "↑100%" },
        { type: "threat_detection", label: "Fraud Detection", value: "99.9%", improvement: "↑92%" },
        { type: "cost_savings", label: "Fraud Losses", value: "$2.3M", improvement: "↓87%" },
        { type: "response_time", label: "Detection Time", value: "0.3sec", improvement: "↓95%" }
      ],
      implementationPhases: [
        {
          title: "Compliance Gap Analysis",
          duration: "2 weeks",
          description: "Detailed PCI DSS assessment and identification of compliance requirements for Level 1 certification."
        },
        {
          title: "Payment Security Hardening",
          duration: "10 weeks",
          description: "Implementation of secure payment processing infrastructure with end-to-end encryption."
        },
        {
          title: "Fraud Detection Deployment",
          duration: "6 weeks",
          description: "Real-time fraud detection system with machine learning algorithms for transaction monitoring."
        },
        {
          title: "Compliance Certification",
          duration: "6 weeks",
          description: "PCI DSS Level 1 certification process with ongoing compliance monitoring setup."
        }
      ],
      detailedResults: [
        {
          category: "Fraud Prevention",
          description: "Prevented $2.3M in fraudulent transactions while reducing false positives by 78% through advanced ML algorithms.",
          improvement: "$2.3M",
          metric: "Fraud Prevented"
        },
        {
          category: "Compliance Achievement",
          description: "Achieved PCI DSS Level 1 compliance enabling expansion into new markets and increased customer trust.",
          improvement: "Level 1",
          metric: "PCI DSS Status"
        },
        {
          category: "Processing Speed",
          description: "Reduced transaction processing time by 45% while maintaining highest security standards.",
          improvement: "45%",
          metric: "Speed Improvement"
        }
      ],
      testimonial: {
        name: "Michael Chen",
        title: "Chief Technology Officer",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
        quote: "The fraud detection system has been a game-changer. We're now preventing millions in losses while providing faster, more secure transactions for our customers. SecureCore's expertise in fintech security is unmatched.",
        highlights: ["$2.3M Fraud Prevented", "PCI DSS Level 1", "Zero Downtime"]
      }
    },
    {
      id: 3,
      client: "Global Manufacturing Corp",
      industry: "Manufacturing",
      location: "Detroit, MI",
      image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&h=600&fit=crop",
      challenge: `Industrial IoT devices across 12 manufacturing plants created massive attack surface with no centralized security management. Critical production systems were vulnerable to ransomware and industrial espionage threats.`,
      solutionOverview: `Implemented industrial cybersecurity framework with OT/IT network segmentation, IoT device security, and specialized threat detection for manufacturing environments.`,
      solutionHighlights: ["OT/IT Segmentation", "IoT Security", "Industrial Threat Detection", "Production Continuity", "Supply Chain Security"],
      timeline: "10 months",
      keyMetrics: [
        { type: "threat_detection", label: "OT Threats Blocked", value: "1,247", improvement: "↑100%" },
        { type: "incidents", label: "Production Downtime", value: "0hrs", improvement: "↓100%" },
        { type: "compliance", label: "Security Coverage", value: "100%", improvement: "↑85%" },
        { type: "response_time", label: "Incident Response", value: "8min", improvement: "↓90%" }
      ],
      implementationPhases: [
        {
          title: "OT/IT Assessment",
          duration: "6 weeks",
          description: "Comprehensive assessment of operational technology and IT systems across all manufacturing facilities."
        },
        {
          title: "Network Segmentation",
          duration: "16 weeks",
          description: "Implementation of secure network segmentation between OT and IT systems with controlled access points."
        },
        {
          title: "IoT Device Security",
          duration: "12 weeks",
          description: "Deployment of IoT security solutions with device discovery, vulnerability management, and monitoring."
        },
        {
          title: "Threat Detection Deployment",
          duration: "8 weeks",
          description: "Industrial-specific threat detection with behavioral analysis for manufacturing environments."
        }
      ],
      detailedResults: [
        {
          category: "Production Security",
          description: "Secured 12 manufacturing plants with zero production downtime incidents due to security events.",
          improvement: "100%",
          metric: "Uptime Maintained"
        },
        {
          category: "Threat Prevention",
          description: "Blocked 1,247 OT-specific threats including ransomware attempts and industrial espionage.",
          improvement: "1,247",
          metric: "Threats Blocked"
        },
        {
          category: "Operational Efficiency",
          description: "Reduced security incident response time from 80 minutes to 8 minutes through automated detection.",
          improvement: "90%",
          metric: "Response Improvement"
        }
      ],
      testimonial: {
        name: "Jennifer Rodriguez",
        title: "VP of Operations & Security",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face",
        quote: "SecureCore understood the unique challenges of securing industrial environments. Their solution protects our production systems without impacting operations. We've had zero security-related downtime since implementation.",
        highlights: ["Zero Downtime", "1,247 Threats Blocked", "12 Plants Secured"]
      }
    },
    {
      id: 4,
      client: "TechStart Innovations",
      industry: "Technology",
      location: "San Francisco, CA",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
      challenge: `Fast-growing tech startup with cloud-native architecture faced sophisticated APT attacks targeting intellectual property. Rapid scaling created security gaps in DevOps pipeline and cloud infrastructure.`,
      solutionOverview: `Implemented cloud-native security architecture with DevSecOps integration, advanced threat hunting, and IP protection for high-growth technology company.`,
      solutionHighlights: ["Cloud Security", "DevSecOps", "IP Protection", "Advanced Threat Hunting", "Scalable Architecture"],
      timeline: "4 months",
      keyMetrics: [
        { type: "threat_detection", label: "APT Detection", value: "100%", improvement: "↑100%" },
        { type: "compliance", label: "DevOps Security", value: "95%", improvement: "↑95%" },
        { type: "response_time", label: "Threat Response", value: "2min", improvement: "↓96%" },
        { type: "cost_savings", label: "Security ROI", value: "340%", improvement: "↑340%" }
      ],
      implementationPhases: [
        {
          title: "Cloud Security Assessment",
          duration: "2 weeks",
          description: "Comprehensive assessment of cloud infrastructure and identification of security gaps in rapid scaling."
        },
        {
          title: "DevSecOps Integration",
          duration: "6 weeks",
          description: "Integration of security into CI/CD pipeline with automated security testing and compliance checks."
        },
        {
          title: "Threat Hunting Deployment",
          duration: "4 weeks",
          description: "Advanced threat hunting capabilities with behavioral analysis for APT detection."
        },
        {
          title: "IP Protection Implementation",
          duration: "4 weeks",
          description: "Intellectual property protection with data classification and access controls."
        }
      ],
      detailedResults: [
        {
          category: "IP Protection",
          description: "Protected critical intellectual property with zero successful data exfiltration attempts.",
          improvement: "100%",
          metric: "IP Security"
        },
        {
          category: "DevOps Security",
          description: "Integrated security into development pipeline with 95% automated security coverage.",
          improvement: "95%",
          metric: "Pipeline Security"
        },
        {
          category: "Threat Detection",
          description: "Detected and prevented 23 APT attempts with 2-minute average response time.",
          improvement: "23",
          metric: "APTs Prevented"
        }
      ],
      testimonial: {
        name: "David Park",
        title: "Chief Security Officer",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
        quote: "SecureCore's cloud-native approach perfectly matched our architecture. They secured our rapid growth without slowing down innovation. The DevSecOps integration has made security a competitive advantage.",
        highlights: ["Zero IP Theft", "95% Pipeline Security", "340% Security ROI"]
      }
    }
  ];

  // Mock data for statistics overview
  const successStats = [
    { type: "clients", value: "500+", label: "Enterprise Clients", subtitle: "Across 6 continents" },
    { type: "success_rate", value: "99.8%", label: "Success Rate", subtitle: "Project completion" },
    { type: "avg_improvement", value: "87%", label: "Avg Security Improvement", subtitle: "Threat detection" },
    { type: "retention", value: "96%", label: "Client Retention", subtitle: "Long-term partnerships" },
    { type: "industries", value: "20+", label: "Industries Served", subtitle: "Specialized expertise" },
    { type: "certifications", value: "50+", label: "Security Certifications", subtitle: "Team expertise" }
  ];

  // Mock data for industry showcase
  const industryData = [
    {
      name: "Healthcare",
      description: "HIPAA compliance and patient data protection",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
      clientCount: 85,
      challenges: ["HIPAA Compliance", "Patient Data Security", "Legacy System Integration"],
      solutions: ["End-to-end Encryption", "Access Control", "Audit Logging"],
      successMetrics: [
        { value: "100%", label: "HIPAA Compliance" },
        { value: "Zero", label: "Data Breaches" }
      ]
    },
    {
      name: "Financial Services",
      description: "PCI DSS compliance and fraud prevention",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop",
      clientCount: 120,
      challenges: ["PCI DSS Compliance", "Fraud Detection", "Regulatory Requirements"],
      solutions: ["Real-time Monitoring", "Fraud Analytics", "Compliance Automation"],
      successMetrics: [
        { value: "99.9%", label: "Fraud Detection" },
        { value: "$50M+", label: "Fraud Prevented" }
      ]
    },
    {
      name: "Manufacturing",
      description: "Industrial IoT and OT security",
      image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=600&h=400&fit=crop",
      clientCount: 65,
      challenges: ["OT/IT Convergence", "IoT Security", "Production Continuity"],
      solutions: ["Network Segmentation", "IoT Monitoring", "Industrial Firewalls"],
      successMetrics: [
        { value: "Zero", label: "Production Downtime" },
        { value: "1000+", label: "Devices Secured" }
      ]
    },
    {
      name: "Technology",
      description: "Cloud security and IP protection",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
      clientCount: 95,
      challenges: ["Cloud Security", "DevSecOps", "IP Protection"],
      solutions: ["Cloud-Native Security", "Pipeline Integration", "Threat Hunting"],
      successMetrics: [
        { value: "95%", label: "Pipeline Security" },
        { value: "Zero", label: "IP Theft" }
      ]
    },
    {
      name: "Retail",
      description: "E-commerce and customer data protection",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
      clientCount: 75,
      challenges: ["E-commerce Security", "Customer Data", "Payment Processing"],
      solutions: ["Web Application Security", "Data Encryption", "Secure Payments"],
      successMetrics: [
        { value: "99.5%", label: "Uptime" },
        { value: "Zero", label: "Card Data Breaches" }
      ]
    },
    {
      name: "Government",
      description: "Critical infrastructure and classified data",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop",
      clientCount: 35,
      challenges: ["Critical Infrastructure", "Classified Data", "Nation-State Threats"],
      solutions: ["Zero Trust Architecture", "Advanced Threat Detection", "Secure Communications"],
      successMetrics: [
        { value: "100%", label: "Clearance Level" },
        { value: "Zero", label: "Successful Attacks" }
      ]
    }
  ];

  // Filter stories based on selected criteria
  useEffect(() => {
    let filtered = transformationStories;

    if (selectedIndustry !== 'all') {
      filtered = filtered?.filter(story => 
        story?.industry?.toLowerCase()?.replace(' ', '_') === selectedIndustry
      );
    }

    if (selectedChallenge !== 'all') {
      filtered = filtered?.filter(story => 
        story?.solutionHighlights?.some(highlight => 
          highlight?.toLowerCase()?.includes(selectedChallenge?.replace('_', ' '))
        )
      );
    }

    // Sort stories
    switch (sortBy) {
      case 'impact':
        filtered?.sort((a, b) => {
          const aImpact = a?.keyMetrics?.reduce((sum, metric) => 
            sum + parseInt(metric?.improvement?.replace(/[^\d]/g, '')), 0
          );
          const bImpact = b?.keyMetrics?.reduce((sum, metric) => 
            sum + parseInt(metric?.improvement?.replace(/[^\d]/g, '')), 0
          );
          return bImpact - aImpact;
        });
        break;
      case 'industry':
        filtered?.sort((a, b) => a?.industry?.localeCompare(b?.industry));
        break;
      case 'timeline':
        filtered?.sort((a, b) => {
          const aMonths = parseInt(a?.timeline?.split(' ')?.[0]);
          const bMonths = parseInt(b?.timeline?.split(' ')?.[0]);
          return aMonths - bMonths;
        });
        break;
      default: // recent
        filtered?.sort((a, b) => b?.id - a?.id);
    }

    setFilteredStories(filtered);
  }, [selectedIndustry, selectedChallenge, sortBy]);

  const handleViewDetails = (story) => {
    setSelectedStory(story);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedStory(null);
  };

  const handleClearFilters = () => {
    setSelectedIndustry('all');
    setSelectedChallenge('all');
    setSortBy('recent');
  };

  const handleIndustrySelect = (industry) => {
    setSelectedIndustry(industry);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary via-secondary to-primary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center text-white">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Icon name="Award" size={24} className="text-white" />
              <span className="text-sm font-medium uppercase tracking-wide">Client Success Stories</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Transforming Security,
              <br />
              <span className="text-trust-builder">Delivering Results</span>
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
              Discover how SecureCore has helped enterprises across industries achieve measurable security improvements, 
              regulatory compliance, and business growth through proven cybersecurity solutions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button
                variant="default"
                size="lg"
                iconName="Play"
                iconPosition="left"
                iconSize={20}
                className="bg-white text-primary hover:bg-white/90"
              >
                Watch Success Stories
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Download"
                iconPosition="left"
                iconSize={20}
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                Download Case Studies
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        {/* Statistics Overview */}
        <StatsOverview stats={successStats} />

        {/* Industry Showcase */}
        <IndustryShowcase 
          industries={industryData} 
          onIndustrySelect={handleIndustrySelect}
        />

        {/* Filter Bar */}
        <FilterBar
          selectedIndustry={selectedIndustry}
          selectedChallenge={selectedChallenge}
          sortBy={sortBy}
          onIndustryChange={setSelectedIndustry}
          onChallengeChange={setSelectedChallenge}
          onSortChange={setSortBy}
          onClearFilters={handleClearFilters}
        />

        {/* Results Summary */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {filteredStories?.length} Success Stories
              </h2>
              <p className="text-muted-foreground">
                {selectedIndustry !== 'all' && `Filtered by ${selectedIndustry?.replace('_', ' ')} industry`}
                {selectedChallenge !== 'all' && ` • ${selectedChallenge?.replace('_', ' ')} challenges`}
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Icon name="TrendingUp" size={16} />
                  <span>Avg 87% improvement</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={16} />
                  <span>6-month avg timeline</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stories Grid */}
        {filteredStories?.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {filteredStories?.map((story) => (
              <StoryCard
                key={story?.id}
                story={story}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Stories Found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your filters to see more transformation stories.
            </p>
            <Button
              variant="outline"
              onClick={handleClearFilters}
              iconName="RotateCcw"
              iconPosition="left"
              iconSize={16}
            >
              Clear All Filters
            </Button>
          </div>
        )}

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 lg:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Write Your Success Story?</h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Join hundreds of enterprises who have transformed their security posture with SecureCore. 
            Let's discuss how we can deliver similar results for your organization.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button
              variant="default"
              size="lg"
              iconName="Calendar"
              iconPosition="left"
              iconSize={20}
              className="bg-white text-primary hover:bg-white/90"
            >
              Schedule Consultation
            </Button>
            <Link to="/enterprise-solutions-hub">
              <Button
                variant="outline"
                size="lg"
                iconName="ArrowRight"
                iconPosition="right"
                iconSize={20}
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                Explore Solutions
              </Button>
            </Link>
          </div>
        </div>
      </main>
      {/* Story Detail Modal */}
      <StoryDetailModal
        story={selectedStory}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
      {/* Footer */}
      <footer className="bg-authority-black text-white py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <Icon name="Shield" size={24} color="white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">SecureCore</h3>
                  <p className="text-white/60 text-sm">Enterprise</p>
                </div>
              </div>
              <p className="text-white/80 text-sm">
                Transforming enterprise security through proven solutions and measurable results.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Success Stories</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="#" className="hover:text-white transition-colors">Healthcare</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Financial Services</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Manufacturing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Technology</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">White Papers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security Assessments</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Industry Reports</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li className="flex items-center space-x-2">
                  <Icon name="Phone" size={16} />
                  <span>1-800-SECURE-1</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Icon name="Mail" size={16} />
                  <span>success@securecore.com</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Icon name="MapPin" size={16} />
                  <span>Global Headquarters</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/60 text-sm">
              © {new Date()?.getFullYear()} SecureCore Enterprise. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ClientTransformationStories;