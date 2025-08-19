import { FolderKanban, Target, Users, Calendar, ArrowRight, CheckCircle, Clock, AlertTriangle, TrendingUp, Send, User, Mail, MessageSquare, BarChart3, FileCheck, Briefcase, Layers, GitBranch } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useState, useRef, useEffect } from "react";
import { motion, useInView, useScroll, useTransform, useSpring } from "motion/react";
import { ProjectProgressBar, ProjectPhaseReveal } from "../animations/ServiceAnimations";
import { AnimatedText } from "../animations/ScrollAnimations";
import { LearningLadder } from "../animations/LearningLadder";

const roadmapPhases = [
  { phase: "Initiation", duration: "2-4 weeks", status: "completed", description: "Project charter, stakeholder identification, and initial risk assessment" },
  { phase: "Planning", duration: "4-6 weeks", status: "completed", description: "Detailed project plans, resource allocation, and timeline development" },
  { phase: "Execution", duration: "12-24 weeks", status: "active", description: "Implementation of project deliverables with continuous monitoring" },
  { phase: "Monitoring", duration: "Ongoing", status: "active", description: "Performance tracking, quality assurance, and stakeholder communication" },
  { phase: "Closure", duration: "2-3 weeks", status: "pending", description: "Final deliverables, documentation, and project evaluation" }
];

const accordionSections = [
  {
    title: "Project Scope & Requirements",
    icon: Target,
    content: {
      overview: "We define clear project boundaries, objectives, and success criteria to ensure alignment with your strategic goals.",
      details: [
        "Comprehensive stakeholder analysis and requirements gathering",
        "Detailed scope definition with clear boundaries and exclusions", 
        "Success criteria and key performance indicators establishment",
        "Risk assessment and mitigation strategy development",
        "Resource requirements and budget planning"
      ]
    }
  },
  {
    title: "Risk Management & Mitigation",
    icon: AlertTriangle,
    content: {
      overview: "Proactive risk identification and management ensures project success while maintaining compliance standards.",
      details: [
        "Comprehensive risk register with probability and impact analysis",
        "Regulatory and compliance risk assessment protocols",
        "Contingency planning for critical project components",
        "Continuous risk monitoring and review processes",
        "Stakeholder communication and escalation procedures"
      ]
    }
  },
  {
    title: "Resource Allocation & Teams",
    icon: Users,
    content: {
      overview: "Strategic resource planning and team management optimize efficiency while ensuring quality delivery.",
      details: [
        "Expert team selection based on project requirements",
        "Resource capacity planning and workload optimization",
        "Cross-functional team coordination and communication",
        "Performance monitoring and quality assurance protocols",
        "Knowledge transfer and training program implementation"
      ]
    }
  },
  {
    title: "Timeline & Milestone Tracking", 
    icon: Clock,
    content: {
      overview: "Detailed project scheduling with milestone tracking ensures timely delivery and stakeholder satisfaction.",
      details: [
        "Comprehensive project timeline with critical path analysis",
        "Milestone definition with clear deliverables and acceptance criteria",
        "Progress tracking and reporting dashboard implementation",
        "Schedule optimization and resource reallocation strategies",
        "Stakeholder communication and status reporting protocols"
      ]
    }
  }
];

// Dynamic Milestone Tracking Visualization
function DynamicMilestoneTracker() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const milestones = [
    { 
      id: 1, 
      title: "Requirements Gathering", 
      status: "completed", 
      progress: 100, 
      icon: FileCheck,
      connections: [2, 3] 
    },
    { 
      id: 2, 
      title: "Team Assignment", 
      status: "completed", 
      progress: 100, 
      icon: Users,
      connections: [4] 
    },
    { 
      id: 3, 
      title: "Risk Assessment", 
      status: "completed", 
      progress: 100, 
      icon: AlertTriangle,
      connections: [4] 
    },
    { 
      id: 4, 
      title: "Development Phase", 
      status: "active", 
      progress: 65, 
      icon: Layers,
      connections: [5] 
    },
    { 
      id: 5, 
      title: "Quality Review", 
      status: "pending", 
      progress: 0, 
      icon: CheckCircle,
      connections: [6] 
    },
    { 
      id: 6, 
      title: "Delivery", 
      status: "pending", 
      progress: 0, 
      icon: TrendingUp,
      connections: [] 
    }
  ];

  const [animatedProgress, setAnimatedProgress] = useState<{[key: number]: number}>({});
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!isInView) return;
    
    milestones.forEach((milestone, index) => {
      setTimeout(() => {
        setAnimatedProgress(prev => ({
          ...prev,
          [milestone.id]: milestone.progress
        }));
      }, index * 800);
    });
  }, [isInView]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'green';
      case 'active': return 'blue';
      case 'pending': return 'gray';
      default: return 'gray';
    }
  };

  return (
    <div ref={containerRef} className="relative h-[500px] w-full bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl border border-green-200 overflow-hidden p-8">
      {/* Project Dashboard Background */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="dashboardGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <rect x="9" y="9" width="2" height="2" fill="currentColor" className="text-green-400" />
              <path d="M0 10 L20 10 M10 0 L10 20" stroke="currentColor" strokeWidth="0.5" className="text-blue-400" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dashboardGrid)" />
        </svg>
      </div>

      {/* Project Flow Connections */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="projectFlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#059669" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#0EA5E9" stopOpacity="1" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.8" />
          </linearGradient>
          
          <filter id="projectGlow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Connection lines */}
        <motion.path
          d="M15 25 Q50 15, 85 30 Q60 50, 20 70 Q70 85, 85 70"
          stroke="url(#projectFlow)"
          strokeWidth="2"
          fill="none"
          filter="url(#projectGlow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 0.6 } : undefined}
          transition={{ duration: 3, delay: 1, ease: "easeInOut" }}
        />
      </svg>

      {/* Milestone Cards */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 gap-6 h-full">
        {milestones.map((milestone, index) => {
          const Icon = milestone.icon;
          const statusColor = getStatusColor(milestone.status);
          const progress = animatedProgress[milestone.id] || 0;
          
          return (
            <motion.div
              key={milestone.id}
              className="relative"
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : undefined}
              transition={{ 
                duration: 0.8,
                delay: index * 0.3,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <motion.div
                className={`relative bg-white rounded-2xl p-4 shadow-lg border-2 transition-all duration-500 ${
                  milestone.status === 'completed' 
                    ? 'border-green-200 shadow-green-100' 
                    : milestone.status === 'active'
                    ? 'border-blue-200 shadow-blue-100'
                    : 'border-gray-200 shadow-gray-100'
                }`}
                animate={milestone.status === 'active' ? {
                  boxShadow: [
                    "0 4px 20px rgba(59, 130, 246, 0.1)",
                    "0 8px 30px rgba(59, 130, 246, 0.2)",
                    "0 4px 20px rgba(59, 130, 246, 0.1)"
                  ]
                } : undefined}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                {/* Status indicator */}
                <div className="absolute -top-2 -right-2">
                  <motion.div
                    className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      milestone.status === 'completed' 
                        ? 'bg-green-500' 
                        : milestone.status === 'active'
                        ? 'bg-blue-500'
                        : 'bg-gray-400'
                    }`}
                    animate={milestone.status === 'active' ? {
                      scale: [1, 1.2, 1],
                      boxShadow: [
                        "0 0 0 0 rgba(59, 130, 246, 0.4)",
                        "0 0 0 8px rgba(59, 130, 246, 0)",
                        "0 0 0 0 rgba(59, 130, 246, 0.4)"
                      ]
                    } : undefined}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.5
                    }}
                  >
                    {milestone.status === 'completed' && (
                      <CheckCircle className="w-4 h-4 text-white" />
                    )}
                    {milestone.status === 'active' && (
                      <Clock className="w-4 h-4 text-white" />
                    )}
                    {milestone.status === 'pending' && (
                      <Calendar className="w-4 h-4 text-white" />
                    )}
                  </motion.div>
                </div>

                {/* Icon */}
                <motion.div 
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${
                    milestone.status === 'completed' 
                      ? 'bg-green-100 text-green-600' 
                      : milestone.status === 'active'
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Icon className="w-6 h-6" />
                </motion.div>

                {/* Title */}
                <h4 className={`font-bold text-sm mb-2 ${
                  milestone.status === 'completed' 
                    ? 'text-green-700' 
                    : milestone.status === 'active'
                    ? 'text-blue-700'
                    : 'text-gray-500'
                }`}>
                  {milestone.title}
                </h4>

                {/* Progress bar */}
                <div className="relative">
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <motion.div
                      className={`h-2 rounded-full ${
                        milestone.status === 'completed' 
                          ? 'bg-green-500' 
                          : milestone.status === 'active'
                          ? 'bg-blue-500'
                          : 'bg-gray-400'
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ 
                        duration: 1.5, 
                        delay: index * 0.8 + 0.5,
                        ease: "easeOut"
                      }}
                    />
                  </div>
                  <motion.span 
                    className={`text-xs font-semibold ${
                      milestone.status === 'completed' 
                        ? 'text-green-600' 
                        : milestone.status === 'active'
                        ? 'text-blue-600'
                        : 'text-gray-500'
                    }`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.8 + 1 }}
                  >
                    {progress}%
                  </motion.span>
                </div>

                {/* Activity indicator for active milestone */}
                {milestone.status === 'active' && (
                  <motion.div
                    className="absolute inset-0 bg-blue-100 rounded-2xl opacity-0"
                    animate={{ opacity: [0, 0.3, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                )}
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Project Status Dashboard */}
      <motion.div
        className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-white/20"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ delay: 2.5 }}
      >
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-green-700 font-medium">3 Completed</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-blue-700 font-medium">1 In Progress</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
              <span className="text-gray-600 font-medium">2 Pending</span>
            </div>
          </div>
          <div className="text-right">
            <motion.div 
              className="text-lg font-bold text-green-600"
              animate={{ 
                color: ["#059669", "#0EA5E9", "#059669"]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              62% Complete
            </motion.div>
            <div className="text-xs text-gray-600">Project Timeline</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function ProjectManagementPage() {
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  return (
    <div className="bg-light-bg min-h-screen">
      {/* Learning Ladder Animation */}
      <LearningLadder />
      
      {/* Project Progress Bar */}
      <ProjectProgressBar />
      
      {/* Split-Screen Hero */}
      <section className="py-16 lg:py-20 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center min-h-[420px]">
            {/* Left: Project Plan Image */}
            <ProjectPhaseReveal>
              <div className="relative max-w-full">
                <div className="w-full max-w-full overflow-hidden rounded-3xl light-shadow-lg">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9qZWN0JTIwbWFuYWdlbWVudCUyMHBsYW5uaW5nfGVufDF8fHx8MTc1NTUyOTc0MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Detailed pharmaceutical project planning and management workflow"
                    className="w-full h-[280px] md:h-[320px] lg:h-[360px] object-cover"
                  />
                </div>
                
                {/* Overlay stats */}
                <motion.div 
                  className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm p-4 rounded-xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1, duration: 0.6 }}
                >
                  <div className="text-2xl font-bold text-green-600">98%</div>
                  <div className="text-sm text-gray-600">On-Time Delivery</div>
                </motion.div>
                
                <motion.div 
                  className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-sm p-4 rounded-xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.3, duration: 0.6 }}
                >
                  <div className="text-2xl font-bold text-blue-600">500+</div>
                  <div className="text-sm text-gray-600">Projects Managed</div>
                </motion.div>
              </div>
            </ProjectPhaseReveal>
            
            {/* Right: Intro Text */}
            <ProjectPhaseReveal delay={0.3}>
              <div className="space-y-6">
                <motion.div 
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <FolderKanban className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-green-600 font-semibold">Expert Project Leadership</span>
                    <span className="text-light-secondary text-sm">Pharmaceutical Excellence</span>
                  </div>
                </motion.div>
                
                <div className="space-y-4">
                  <AnimatedText 
                    text="Pharma Project Management"
                    className="text-4xl lg:text-5xl font-bold text-light-primary leading-tight"
                  />
                  
                  <motion.p 
                    className="text-lg text-light-secondary leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5 }}
                  >
                    Strategic project leadership that delivers pharmaceutical initiatives on time, 
                    within budget, and in full compliance with regulatory requirements.
                  </motion.p>
                </div>
                
                <motion.div 
                  className="space-y-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2 }}
                >
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-light-primary font-medium">FDA-validated project methodologies</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-light-primary font-medium">Risk-based project management approach</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-light-primary font-medium">Dedicated pharmaceutical project experts</span>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex flex-col sm:flex-row gap-3 pt-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.5 }}
                >
                  <button className="light-button-primary px-6 py-3 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 group">
                    Start Your Project
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="light-button-secondary px-6 py-3 border-green-600 text-green-600 hover:bg-green-50">
                    View Case Studies
                  </button>
                </motion.div>
              </div>
            </ProjectPhaseReveal>
          </div>
        </div>
      </section>

      {/* Dynamic Milestone Tracker */}
      <section className="py-20 bg-light-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectPhaseReveal>
            <div className="text-center space-y-6 mb-16">
              <AnimatedText 
                text="Real-Time Project Monitoring"
                className="text-4xl font-bold text-light-primary"
              />
              <motion.p 
                className="text-xl text-light-secondary max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                Live dashboard tracking project milestones, team progress, and deliverable status with real-time updates.
              </motion.p>
            </div>
          </ProjectPhaseReveal>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <DynamicMilestoneTracker />
          </motion.div>
        </div>
      </section>

      {/* Roadmap Graphic Overview with Project Phases */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectPhaseReveal>
            <div className="text-center space-y-6 mb-16">
              <AnimatedText 
                text="Project Lifecycle Roadmap"
                className="text-4xl font-bold text-light-primary"
              />
              <motion.p 
                className="text-xl text-light-secondary max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                Our proven project management methodology ensures systematic delivery 
                from initiation through successful closure and evaluation.
              </motion.p>
            </div>
          </ProjectPhaseReveal>
          
          <ProjectPhaseReveal delay={0.5}>
            <div className="relative">
              {/* Roadmap timeline */}
              <div className="flex justify-between items-center mb-8">
                <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 z-0"></div>
                <motion.div 
                  className="absolute top-6 left-0 h-1 bg-gradient-to-r from-green-500 to-blue-500 z-10"
                  initial={{ width: 0 }}
                  animate={{ width: '60%' }}
                  transition={{ delay: 1.5, duration: 2, ease: "easeOut" }}
                />
                
                {roadmapPhases.map((phase, index) => (
                  <motion.div 
                    key={index} 
                    className="relative z-20 flex flex-col items-center"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + index * 0.3, duration: 0.6 }}
                  >
                    <motion.div 
                      className={`w-12 h-12 rounded-full border-4 flex items-center justify-center font-bold text-sm
                        ${phase.status === 'completed' ? 'bg-green-500 border-green-500 text-white' : 
                          phase.status === 'active' ? 'bg-blue-500 border-blue-500 text-white' :
                          'bg-white border-gray-300 text-gray-500'}`}
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.3 }}
                    >
                      {index + 1}
                    </motion.div>
                    <div className="mt-4 text-center max-w-32">
                      <div className={`font-bold text-sm
                        ${phase.status === 'completed' ? 'text-green-600' :
                          phase.status === 'active' ? 'text-blue-600' : 'text-gray-500'}`}>
                        {phase.phase}
                      </div>
                      <div className="text-xs text-light-secondary mt-1">{phase.duration}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {/* Phase descriptions */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mt-12">
                {roadmapPhases.map((phase, index) => (
                  <ProjectPhaseReveal key={index} delay={2 + index * 0.2}>
                    <motion.div 
                      className={`p-4 rounded-xl text-center
                        ${phase.status === 'completed' ? 'bg-green-50 border border-green-200' :
                          phase.status === 'active' ? 'bg-blue-50 border border-blue-200' :
                          'bg-gray-50 border border-gray-200'}`}
                      whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="text-sm text-light-secondary leading-relaxed">{phase.description}</p>
                    </motion.div>
                  </ProjectPhaseReveal>
                ))}
              </div>
            </div>
          </ProjectPhaseReveal>
        </div>
      </section>

      {/* Accordion Details with Project Phase Animation */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectPhaseReveal>
            <div className="text-center space-y-6 mb-16">
              <AnimatedText 
                text="Comprehensive Project Management Services"
                className="text-4xl font-bold text-light-primary"
              />
              <motion.p 
                className="text-xl text-light-secondary max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                Explore our detailed approach to managing pharmaceutical projects 
                with precision, compliance, and operational excellence.
              </motion.p>
            </div>
          </ProjectPhaseReveal>
          
          <div className="space-y-4">
            {accordionSections.map((section, index) => {
              const Icon = section.icon;
              const isOpen = openAccordion === index;
              
              return (
                <ProjectPhaseReveal key={index} delay={index * 0.2}>
                  <motion.div 
                    className="border border-light-border rounded-2xl overflow-hidden light-shadow"
                    whileHover={{ scale: 1.01, boxShadow: "0 10px 40px rgba(0,0,0,0.1)" }}
                    transition={{ duration: 0.3 }}
                  >
                    <button
                      className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                      onClick={() => setOpenAccordion(isOpen ? null : index)}
                    >
                      <div className="flex items-center space-x-4">
                        <motion.div 
                          className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl flex items-center justify-center"
                          whileHover={{ rotate: 180, scale: 1.1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </motion.div>
                        <h3 className="text-xl font-bold text-light-primary">{section.title}</h3>
                      </div>
                      <motion.div
                        animate={{ rotate: isOpen ? 90 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ArrowRight className="w-5 h-5 text-light-secondary" />
                      </motion.div>
                    </button>
                    
                    <motion.div
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 border-t border-light-border bg-gray-50">
                        <div className="pt-6 space-y-4">
                          <p className="text-light-secondary leading-relaxed">{section.content.overview}</p>
                          <div>
                            <h4 className="font-semibold text-light-primary mb-3">Key Components:</h4>
                            <ul className="space-y-2">
                              {section.content.details.map((detail, idx) => (
                                <motion.li 
                                  key={idx} 
                                  className="flex items-start space-x-2"
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={isOpen ? { opacity: 1, x: 0 } : undefined}
                                  transition={{ delay: idx * 0.1 }}
                                >
                                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                                  <span className="text-light-secondary text-sm leading-relaxed">{detail}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </ProjectPhaseReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Embedded Contact Form CTA */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectPhaseReveal>
            <motion.div 
              className="bg-white rounded-3xl p-12 light-shadow-lg border border-light-border"
              whileHover={{ y: -5, boxShadow: "0 20px 60px rgba(0,0,0,0.1)" }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center space-y-6 mb-12">
                <AnimatedText 
                  text="Ready to Launch Your Project?"
                  className="text-4xl font-bold text-light-primary"
                />
                <motion.p 
                  className="text-xl text-light-secondary max-w-2xl mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                >
                  Get started with a complimentary project assessment and discover how our 
                  expert project management can drive your pharmaceutical initiatives to success.
                </motion.p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-light-primary mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-light-secondary" />
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full pl-10 pr-4 py-3 border border-light-border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-light-primary mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-light-secondary" />
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full pl-10 pr-4 py-3 border border-light-border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-light-primary mb-2">
                    Project Details *
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-4 w-5 h-5 text-light-secondary" />
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-light-border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Tell us about your project requirements, timeline, and objectives..."
                    />
                  </div>
                </div>
                
                <div className="text-center">
                  <motion.button
                    type="submit"
                    className="bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold px-12 py-4 rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-300 inline-flex items-center gap-3 text-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Send className="w-5 h-5" />
                    Request Project Assessment
                  </motion.button>
                  <p className="text-sm text-light-secondary mt-4">
                    We'll respond within 24 hours with a customized project approach
                  </p>
                </div>
              </form>
            </motion.div>
          </ProjectPhaseReveal>
        </div>
      </section>
    </div>
  );
}