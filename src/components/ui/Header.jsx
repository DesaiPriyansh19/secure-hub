import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    {
      name: 'Enterprise Solutions',
      path: '/enterprise-solutions-hub',
      description: 'Comprehensive security solutions for enterprise'
    },
    {
      name: 'Client Stories',
      path: '/client-transformation-stories',
      description: 'Success stories and transformations'
    },
    // {
    //   name: 'Threat Intelligence',
    //   path: '/threat-intelligence',
    //   description: 'Real-time security insights'
    // },
    // {
    //   name: 'Compliance Hub',
    //   path: '/compliance-hub',
    //   description: 'Regulatory compliance solutions'
    // }
  ];

  const secondaryItems = [
    { name: 'Resources', path: '/resources' },
    { name: 'Support', path: '/support' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-background/95 backdrop-blur-md shadow-enterprise border-b border-border' 
        : 'bg-background/80 backdrop-blur-sm'
    }`}>
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-6 lg:px-8">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center shadow-enterprise group-hover:shadow-enterprise-lg transition-all duration-300">
                  <Icon 
                    name="Shield" 
                    size={24} 
                    color="white" 
                    className="group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-trust-builder rounded-full security-pulse"></div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  SecureCore
                </h1>
                <p className="text-xs text-muted-foreground font-medium">
                  Enterprise
                </p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`relative px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 group ${
                  isActivePath(item?.path)
                    ? 'text-primary bg-primary/5' :'text-foreground hover:text-primary hover:bg-muted/50'
                }`}
              >
                {item?.name}
                {isActivePath(item?.path) && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full"></div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></div>
              </Link>
            ))}
            
            {/* More Menu */}
            {/* <div className="relative group">
              <button className="flex items-center px-4 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-all duration-300">
                More
                <Icon name="ChevronDown" size={16} className="ml-1 group-hover:rotate-180 transition-transform duration-300" />
              </button>
              
              <div className="absolute top-full right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-enterprise-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                <div className="py-2">
                  {secondaryItems?.map((item) => (
                    <Link
                      key={item?.path}
                      to={item?.path}
                      className="block px-4 py-2 text-sm text-popover-foreground hover:bg-muted/50 hover:text-primary transition-colors duration-200"
                    >
                      {item?.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div> */}
          </nav>

          {/* CTA Section */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                iconName="Phone"
                iconPosition="left"
                iconSize={16}
                className="text-muted-foreground hover:text-primary"
              >
                Contact
              </Button>
              <Button
                variant="default"
                size="sm"
                iconName="Shield"
                iconPosition="left"
                iconSize={16}
                className="bg-conversion-accent hover:bg-conversion-accent/90"
              >
                Get Assessment
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-md text-foreground hover:text-primary hover:bg-muted/50 transition-colors duration-200"
              aria-label="Toggle mobile menu"
            >
              <Icon 
                name={isMobileMenuOpen ? "X" : "Menu"} 
                size={24}
                className="transition-transform duration-300"
              />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="px-6 py-4 bg-card border-t border-border">
            <nav className="space-y-2">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActivePath(item?.path)
                      ? 'text-primary bg-primary/5 border-l-4 border-primary' :'text-foreground hover:text-primary hover:bg-muted/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{item?.name}</span>
                    {isActivePath(item?.path) && (
                      <Icon name="ChevronRight" size={16} className="text-primary" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{item?.description}</p>
                </Link>
              ))}
              
              <div className="pt-4 border-t border-border mt-4">
                {secondaryItems?.map((item) => (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-4 py-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {item?.name}
                  </Link>
                ))}
              </div>
              
              <div className="pt-4 space-y-3">
                <Button
                  variant="outline"
                  fullWidth
                  iconName="Phone"
                  iconPosition="left"
                  iconSize={16}
                >
                  Contact Sales
                </Button>
                <Button
                  variant="default"
                  fullWidth
                  iconName="Shield"
                  iconPosition="left"
                  iconSize={16}
                  className="bg-conversion-accent hover:bg-conversion-accent/90"
                >
                  Get Security Assessment
                </Button>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;