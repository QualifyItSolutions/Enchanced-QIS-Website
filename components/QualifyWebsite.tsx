import { useState, useEffect } from "react";
import { 
  Home,
  Wrench,
  Code,
  Briefcase,
  Shield,
  CheckSquare,
  GraduationCap,
  FileCheck,
  Monitor,
  Phone,
  Info,
  Menu,
  X,
  Download,
  ChevronDown
} from "lucide-react";
import { LandingPage } from "./pages/LandingPage";
import { PharmaEngineeringPage } from "./pages/PharmaEngineeringPage";
import { GxpApplicationsPage } from "./pages/GxpApplicationsPage";
import { ProjectManagementPage } from "./pages/ProjectManagementPage";
import { AuditCompliancePage } from "./pages/AuditCompliancePage";
import { SoftwareValidationPage } from "./pages/SoftwareValidationPage";
import { TrainingProgramsPage } from "./pages/TrainingProgramsPage";
import { RegulatorySupportPage } from "./pages/RegulatorySupportPage";
import { DigitalTrainingPage } from "./pages/DigitalTrainingPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import qualifyLogo from 'figma:asset/442fc26ee1efe256276db495ad34366b32f6da24.png';

const services = [
  { icon: Wrench, label: "Pharma Engineering", page: "pharma-engineering" },
  { icon: Code, label: "GxP Applications", page: "gxp-applications" },
  { icon: Briefcase, label: "Project Management", page: "project-management" },
  { icon: Shield, label: "Audit & Compliance", page: "audit-compliance" },
  { icon: CheckSquare, label: "Software Validation", page: "software-validation" },
  { icon: GraduationCap, label: "Training Programs", page: "training-programs" },
  { icon: FileCheck, label: "Regulatory Support", page: "regulatory-support" },
  { icon: Monitor, label: "Digital Training", page: "digital-training" },
];

const otherPages = [
  { icon: Info, label: "About Us", page: "about" },
  { icon: Phone, label: "Contact", page: "contact" },
];

export function QualifyWebsite() {
  const [activePage, setActivePage] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  // Auto-scroll to top when page changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, [activePage]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const dropdown = document.querySelector('[data-services-dropdown]');
      const button = document.querySelector('[data-services-button]');
      
      if (dropdown && button && 
          !dropdown.contains(event.target as Node) && 
          !button.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handlePageChange = (page: string) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false); // Close dropdown when navigating
  };

  const handleDownloadBrochure = () => {
    // Mock download functionality - in a real app, this would trigger actual file download
    console.log('Downloading Qualify IT Solutions brochure...');
    
    // Show a brief loading state
    const button = document.querySelector('[data-navbar-download]') as HTMLButtonElement;
    if (button) {
      const originalText = button.innerHTML;
      button.innerHTML = '<div class="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2"></div>Downloading...';
      button.disabled = true;
      
      setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
        // In real app, you would trigger the actual download here
        alert('Brochure download started! Check your downloads folder.');
      }, 2000);
    }
  };

  const isServicePage = services.some(service => service.page === activePage);
  const currentService = services.find(service => service.page === activePage);

  const renderContent = () => {
    switch (activePage) {
      case "home":
        return <LandingPage />;
      case "pharma-engineering":
        return <PharmaEngineeringPage />;
      case "gxp-applications":
        return <GxpApplicationsPage />;
      case "project-management":
        return <ProjectManagementPage />;
      case "audit-compliance":
        return <AuditCompliancePage />;
      case "software-validation":
        return <SoftwareValidationPage />;
      case "training-programs":
        return <TrainingProgramsPage />;
      case "regulatory-support":
        return <RegulatorySupportPage />;
      case "digital-training":
        return <DigitalTrainingPage />;
      case "about":
        return <AboutPage />;
      case "contact":
        return <ContactPage />;
      default:
        return <LandingPage />;
    }
  };

  const isHomePage = activePage === "home";

  return (
    <div className={`min-h-screen ${isHomePage ? 'bg-dark-bg' : 'bg-light-bg'}`} style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Navigation Header */}
      <nav className={`${isHomePage ? 'bg-dark-card border-dark-color' : 'bg-light-card border-light-color'} border-b sticky top-0 z-50 backdrop-blur-sm`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center cursor-pointer" onClick={() => handlePageChange("home")}>
              <div className="w-12 h-12 mr-3 relative overflow-hidden rounded-lg">
                <img 
                  src={qualifyLogo} 
                  alt="Qualify IT Solutions"
                  className="w-full h-full object-contain"
                  style={{ 
                    mixBlendMode: 'multiply',
                    backgroundColor: 'transparent' 
                  }}
                />
              </div>
              <div>
                <h1 className={`text-lg font-bold ${isHomePage ? 'text-dark-primary' : 'text-light-primary'}`}>
                  Qualify IT Solutions
                </h1>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => handlePageChange("home")}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activePage === "home"
                    ? isHomePage ? 'text-dark-cta bg-dark-hover' : 'text-pharma-primary bg-light-hover'
                    : isHomePage ? 'text-dark-secondary hover:text-dark-primary' : 'text-light-secondary hover:text-light-primary'
                }`}
              >
                Home
              </button>
              
              {/* Services Dropdown with Improved UX */}
              <div className="relative" data-services-dropdown>
                <button 
                  data-services-button
                  onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${
                    isServicePage
                      ? isHomePage ? 'text-dark-cta bg-dark-hover' : 'text-pharma-primary bg-light-hover'
                      : isHomePage ? 'text-dark-secondary hover:text-dark-primary' : 'text-light-secondary hover:text-light-primary'
                  }`}
                >
                  Services
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {/* Enhanced Dropdown with Active State Highlighting */}
                <div className={`absolute left-0 mt-2 w-72 ${isHomePage ? 'bg-dark-card border-dark-color' : 'bg-light-card border-light-color'} border rounded-lg shadow-xl transition-all duration-200 ${
                  servicesDropdownOpen ? 'opacity-100 visible transform translate-y-0' : 'opacity-0 invisible transform -translate-y-2'
                }`}>
                  <div className="py-2">
                    {services.map((service) => {
                      const Icon = service.icon;
                      const isActiveService = service.page === activePage;
                      return (
                        <button
                          key={service.page}
                          onClick={() => handlePageChange(service.page)}
                          className={`w-full text-left px-4 py-3 text-sm flex items-center space-x-3 transition-all duration-200 ${
                            isActiveService
                              ? isHomePage 
                                ? 'text-dark-cta bg-dark-hover border-l-4 border-dark-cta shadow-sm' 
                                : 'text-pharma-primary bg-pharma-primary/10 border-l-4 border-pharma-primary shadow-sm'
                              : isHomePage 
                                ? 'text-dark-secondary hover:text-dark-primary hover:bg-dark-hover' 
                                : 'text-light-secondary hover:text-light-primary hover:bg-light-hover'
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${isActiveService ? (isHomePage ? 'text-dark-cta' : 'text-pharma-primary') : ''}`} />
                          <div className="flex flex-col">
                            <span className={`font-medium ${isActiveService ? 'font-semibold' : ''}`}>
                              {service.label}
                            </span>
                            {isActiveService && (
                              <span className={`text-xs ${isHomePage ? 'text-dark-secondary' : 'text-light-secondary'}`}>
                                Currently viewing
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <button
                onClick={() => handlePageChange("about")}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activePage === "about"
                    ? isHomePage ? 'text-dark-cta bg-dark-hover' : 'text-pharma-primary bg-light-hover'
                    : isHomePage ? 'text-dark-secondary hover:text-dark-primary' : 'text-light-secondary hover:text-light-primary'
                }`}
              >
                About
              </button>

              <button
                onClick={handleDownloadBrochure}
                data-navbar-download
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                  isHomePage 
                    ? 'text-dark-secondary hover:text-dark-primary border border-dark-color hover:bg-dark-hover' 
                    : 'text-light-secondary hover:text-light-primary border border-light-color hover:bg-light-hover'
                }`}
              >
                <Download className="w-4 h-4" />
                Brochure
              </button>

              <button
                onClick={() => handlePageChange("contact")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  isHomePage 
                    ? 'bg-dark-cta text-white hover:bg-blue-500' 
                    : 'bg-pharma-primary text-white hover:bg-blue-800'
                }`}
              >
                Contact Us
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 rounded-md ${isHomePage ? 'text-dark-secondary' : 'text-light-secondary'}`}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className={`md:hidden ${isHomePage ? 'bg-dark-card border-dark-color' : 'bg-light-card border-light-color'} border-t mt-2 py-4 rounded-b-lg`}>
              <div className="space-y-2">
                <button
                  onClick={() => handlePageChange("home")}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                    activePage === "home"
                      ? isHomePage ? 'text-dark-cta bg-dark-hover' : 'text-pharma-primary bg-light-hover'
                      : isHomePage ? 'text-dark-secondary' : 'text-light-secondary'
                  }`}
                >
                  Home
                </button>
                
                <div className={`px-3 py-2 text-sm font-semibold ${isHomePage ? 'text-dark-primary' : 'text-light-primary'}`}>
                  Services:
                </div>
                {services.map((service) => {
                  const Icon = service.icon;
                  const isActiveService = service.page === activePage;
                  return (
                    <button
                      key={service.page}
                      onClick={() => handlePageChange(service.page)}
                      className={`block w-full text-left px-6 py-2 rounded-md text-sm flex items-center space-x-3 ${
                        isActiveService
                          ? isHomePage 
                            ? 'text-dark-cta bg-dark-hover border-l-4 border-dark-cta' 
                            : 'text-pharma-primary bg-pharma-primary/10 border-l-4 border-pharma-primary'
                          : isHomePage ? 'text-dark-secondary' : 'text-light-secondary'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActiveService ? (isHomePage ? 'text-dark-cta' : 'text-pharma-primary') : ''}`} />
                      <span className={isActiveService ? 'font-semibold' : ''}>{service.label}</span>
                    </button>
                  );
                })}
                
                <button
                  onClick={() => handlePageChange("about")}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                    activePage === "about"
                      ? isHomePage ? 'text-dark-cta bg-dark-hover' : 'text-pharma-primary bg-light-hover'
                      : isHomePage ? 'text-dark-secondary' : 'text-light-secondary'
                  }`}
                >
                  About
                </button>
                
                <button
                  onClick={() => {
                    handleDownloadBrochure();
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium flex items-center gap-2 ${
                    isHomePage 
                      ? 'text-dark-secondary border border-dark-color' 
                      : 'text-light-secondary border border-light-color'
                  }`}
                >
                  <Download className="w-4 h-4" />
                  Download Brochure
                </button>
                
                <button
                  onClick={() => handlePageChange("contact")}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                    isHomePage 
                      ? 'bg-dark-cta text-white' 
                      : 'bg-pharma-primary text-white'
                  }`}
                >
                  Contact Us
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Page Content */}
      <main className="flex-1">
        {renderContent()}
      </main>
    </div>
  );
}