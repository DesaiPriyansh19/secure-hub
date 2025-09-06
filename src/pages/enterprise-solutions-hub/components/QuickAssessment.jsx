import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const QuickAssessment = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const questions = [
    {
      id: 'current_security',
      title: 'Current Security Posture',
      question: 'Which security measures does your organization currently have in place?',
      type: 'multiple',
      options: [
        { id: 'firewall', label: 'Network Firewall' },
        { id: 'antivirus', label: 'Endpoint Antivirus' },
        { id: 'backup', label: 'Data Backup Systems' },
        { id: 'monitoring', label: 'Security Monitoring' },
        { id: 'training', label: 'Employee Security Training' },
        { id: 'incident_response', label: 'Incident Response Plan' }
      ]
    },
    {
      id: 'compliance_needs',
      title: 'Compliance Requirements',
      question: 'Which compliance standards does your organization need to meet?',
      type: 'multiple',
      options: [
        { id: 'gdpr', label: 'GDPR (General Data Protection Regulation)' },
        { id: 'hipaa', label: 'HIPAA (Healthcare)' },
        { id: 'pci_dss', label: 'PCI DSS (Payment Processing)' },
        { id: 'sox', label: 'SOX (Financial Reporting)' },
        { id: 'iso27001', label: 'ISO 27001' },
        { id: 'none', label: 'No specific compliance requirements' }
      ]
    },
    {
      id: 'security_concerns',
      title: 'Primary Security Concerns',
      question: 'What are your biggest security concerns?',
      type: 'multiple',
      options: [
        { id: 'data_breach', label: 'Data Breaches' },
        { id: 'ransomware', label: 'Ransomware Attacks' },
        { id: 'insider_threats', label: 'Insider Threats' },
        { id: 'phishing', label: 'Phishing & Social Engineering' },
        { id: 'cloud_security', label: 'Cloud Security' },
        { id: 'mobile_security', label: 'Mobile Device Security' }
      ]
    },
    {
      id: 'company_info',
      title: 'Company Information',
      question: 'Tell us about your organization',
      type: 'single',
      options: [
        { id: 'small', label: '50-200 employees' },
        { id: 'medium', label: '200-1000 employees' },
        { id: 'large', label: '1000-5000 employees' },
        { id: 'enterprise', label: '5000+ employees' }
      ]
    }
  ];

  const handleAnswerChange = (questionId, optionId, checked) => {
    setAnswers(prev => {
      const currentAnswers = prev?.[questionId] || [];
      const question = questions?.find(q => q?.id === questionId);
      
      if (question?.type === 'single') {
        return { ...prev, [questionId]: [optionId] };
      } else {
        if (checked) {
          return { ...prev, [questionId]: [...currentAnswers, optionId] };
        } else {
          return { ...prev, [questionId]: currentAnswers?.filter(id => id !== optionId) };
        }
      }
    });
  };

  const calculateResults = async () => {
    setIsCalculating(true);
    
    // Simulate calculation delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const securityScore = calculateSecurityScore();
    const recommendations = generateRecommendations();
    const riskLevel = determineRiskLevel(securityScore);
    
    setResults({
      securityScore,
      riskLevel,
      recommendations,
      priorityActions: generatePriorityActions()
    });
    
    setIsCalculating(false);
  };

  const calculateSecurityScore = () => {
    let score = 0;
    const maxScore = 100;
    
    // Current security measures (40 points max)
    const currentSecurity = answers?.current_security || [];
    score += (currentSecurity?.length / 6) * 40;
    
    // Compliance readiness (20 points max)
    const compliance = answers?.compliance_needs || [];
    if (compliance?.includes('none')) {
      score += 10;
    } else {
      score += Math.min(compliance?.length * 5, 20);
    }
    
    // Risk awareness (20 points max)
    const concerns = answers?.security_concerns || [];
    score += Math.min(concerns?.length * 3.33, 20);
    
    // Company size factor (20 points max)
    const companySize = answers?.company_info?.[0];
    const sizeScores = { small: 20, medium: 15, large: 10, enterprise: 5 };
    score += sizeScores?.[companySize] || 0;
    
    return Math.round(Math.min(score, maxScore));
  };

  const determineRiskLevel = (score) => {
    if (score >= 80) return { level: 'Low', color: 'text-trust-builder', bg: 'bg-trust-builder/10' };
    if (score >= 60) return { level: 'Medium', color: 'text-warning', bg: 'bg-warning/10' };
    if (score >= 40) return { level: 'High', color: 'text-error', bg: 'bg-error/10' };
    return { level: 'Critical', color: 'text-destructive', bg: 'bg-destructive/10' };
  };

  const generateRecommendations = () => {
    const recommendations = [];
    const currentSecurity = answers?.current_security || [];
    const concerns = answers?.security_concerns || [];
    
    if (!currentSecurity?.includes('monitoring')) {
      recommendations?.push({
        title: 'Implement Security Monitoring',
        description: 'Deploy 24/7 security monitoring to detect threats in real-time',
        priority: 'High',
        solution: 'Network Security'
      });
    }
    
    if (concerns?.includes('ransomware')) {
      recommendations?.push({
        title: 'Ransomware Protection',
        description: 'Advanced endpoint protection with behavioral analysis',
        priority: 'Critical',
        solution: 'Enterprise Software Protection'
      });
    }
    
    if (concerns?.includes('data_breach')) {
      recommendations?.push({
        title: 'Data Loss Prevention',
        description: 'Implement comprehensive data protection and access controls',
        priority: 'High',
        solution: 'Information Security'
      });
    }
    
    return recommendations?.slice(0, 3);
  };

  const generatePriorityActions = () => {
    return [
      'Conduct comprehensive security audit',
      'Implement multi-factor authentication',
      'Deploy endpoint detection and response',
      'Establish incident response procedures',
      'Provide security awareness training'
    ];
  };

  const nextStep = () => {
    if (currentStep < questions?.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      calculateResults();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentQuestion = questions?.[currentStep];
  const currentAnswers = answers?.[currentQuestion?.id] || [];
  const canProceed = currentAnswers?.length > 0;

  if (results) {
    return (
      <div className="bg-card rounded-xl border border-border shadow-enterprise p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Icon name="Shield" size={32} color="var(--color-primary)" />
          </div>
          <h3 className="text-2xl font-semibold text-foreground mb-2">Security Assessment Results</h3>
          <p className="text-muted-foreground">Your personalized security recommendations</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-6xl font-bold text-primary mb-2">{results?.securityScore}</div>
              <div className="text-lg text-muted-foreground mb-4">Security Score</div>
              <div className={`inline-flex items-center px-4 py-2 rounded-full ${results?.riskLevel?.bg}`}>
                <span className={`font-semibold ${results?.riskLevel?.color}`}>
                  {results?.riskLevel?.level} Risk Level
                </span>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Priority Actions</h4>
              <div className="space-y-2">
                {results?.priorityActions?.map((action, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-semibold text-primary">{index + 1}</span>
                    </div>
                    <span className="text-sm text-foreground">{action}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Recommended Solutions</h4>
            <div className="space-y-4">
              {results?.recommendations?.map((rec, index) => (
                <div key={index} className="bg-muted/10 rounded-lg p-4 border border-border">
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-semibold text-foreground">{rec?.title}</h5>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      rec?.priority === 'Critical' ? 'bg-destructive/10 text-destructive' :
                      rec?.priority === 'High'? 'bg-warning/10 text-warning' : 'bg-primary/10 text-primary'
                    }`}>
                      {rec?.priority}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{rec?.description}</p>
                  <div className="text-xs text-accent font-medium">{rec?.solution}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 flex justify-center space-x-4">
          <Button
            variant="outline"
            iconName="Download"
            iconPosition="left"
            iconSize={16}
          >
            Download Report
          </Button>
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
    );
  }

  if (isCalculating) {
    return (
      <div className="bg-card rounded-xl border border-border shadow-enterprise p-8">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 security-pulse">
            <Icon name="Shield" size={32} color="var(--color-primary)" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">Analyzing Your Security Posture</h3>
          <p className="text-muted-foreground mb-6">Please wait while we calculate your personalized recommendations...</p>
          <div className="w-full bg-muted/20 rounded-full h-2">
            <div className="bg-primary h-2 rounded-full animate-pulse" style={{ width: '75%' }}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border border-border shadow-enterprise p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-foreground">Quick Security Assessment</h3>
          <div className="text-sm text-muted-foreground">
            {currentStep + 1} of {questions?.length}
          </div>
        </div>
        
        <div className="w-full bg-muted/20 rounded-full h-2 mb-6">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / questions?.length) * 100}%` }}
          ></div>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-foreground mb-2">{currentQuestion?.title}</h4>
          <p className="text-muted-foreground mb-6">{currentQuestion?.question}</p>
          
          <div className="space-y-3">
            {currentQuestion?.options?.map((option) => (
              <Checkbox
                key={option?.id}
                label={option?.label}
                checked={currentAnswers?.includes(option?.id)}
                onChange={(e) => handleAnswerChange(currentQuestion?.id, option?.id, e?.target?.checked)}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-between">
        <Button
          variant="outline"
          iconName="ChevronLeft"
          iconPosition="left"
          iconSize={16}
          onClick={prevStep}
          disabled={currentStep === 0}
        >
          Previous
        </Button>
        
        <Button
          variant="default"
          iconName={currentStep === questions?.length - 1 ? "Calculator" : "ChevronRight"}
          iconPosition="right"
          iconSize={16}
          onClick={nextStep}
          disabled={!canProceed}
          className="bg-conversion-accent hover:bg-conversion-accent/90"
        >
          {currentStep === questions?.length - 1 ? 'Get Results' : 'Next'}
        </Button>
      </div>
    </div>
  );
};

export default QuickAssessment;