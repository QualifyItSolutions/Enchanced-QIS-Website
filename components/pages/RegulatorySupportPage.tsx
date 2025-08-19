import { FileCheck, Globe, Users, BookOpen, ArrowRight, CheckCircle, AlertCircle, Building, Scale, FileText, Briefcase, Send, GitBranch, Workflow } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { AnimatedText } from "../animations/ScrollAnimations";
import { LearningLadder } from "../animations/LearningLadder";

const regulatoryServices = [
  {
    icon: FileCheck,
    title: "Regulatory Submissions",
    description: "Expert assistance with regulatory submissions including NDAs, ANDAs, DMFs, and other regulatory filings."
  },
  {
    icon: Globe,
    title: "Global Compliance",
    description: "Navigate complex global regulatory requirements across FDA, EMA, Health Canada, and other authorities."
  },
  {
    icon: Users,
    title: "Regulatory Strategy",
    description: "Strategic regulatory consulting to optimize approval timelines and ensure market access."
  }
];

const regulatoryAreas = [
  "New Drug Applications (NDAs)",
  "Abbreviated New Drug Applications (ANDAs)",
  "Drug Master Files (DMFs)",
  "Investigational New Drug (IND) Applications",
  "Quality by Design (QbD) Submissions",
  "Post-Market Surveillance",
  "Pharmacovigilance Support",
  "Regulatory Intelligence",
  "CMC Documentation",
  "Facility Registration",
  "Product Labeling",
  "Regulatory Communications"
];

const globalMarkets = [
  {
    region: "United States",
    authority: "FDA",
    specialties: ["21 CFR Compliance", "FDA Guidance Documents", "ANDA Submissions"]
  },
  {
    region: "European Union",
    authority: "EMA",
    specialties: ["EU GMP Guidelines", "Marketing Authorization", "Centralized Procedures"]
  },
  {
    region: "Canada",
    authority: "Health Canada",
    specialties: ["NOC Applications", "Quality Standards", "GMP Inspections"]
  },
  {
    region: "Asia-Pacific",
    authority: "Multiple Authorities",
    specialties: ["Regional Registrations", "Local Requirements", "Market Entry"]
  }
];

// Particle Trail Component
function ParticleTrail({ isActive, direction = "right" }: { isActive: boolean; direction?: "left" | "right" }) {
  const particles = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    delay: i * 0.1,
    offset: Math.random() * 20 - 10
  }));

  return (
    <div className="absolute inset-0 pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-2 h-2 bg-emerald-400 rounded-full"
          style={{
            top: `${50 + particle.offset}%`,
            [direction === "right" ? "left" : "right"]: "10%",
          }}
          initial={{ 
            opacity: 0,
            scale: 0,
            [direction === "right" ? "x" : "x"]: direction === "right" ? -50 : 50
          }}
          animate={isActive ? {
            opacity: [0, 1, 1, 0],
            scale: [0, 1, 1, 0],
            [direction === "right" ? "x" : "x"]: direction === "right" ? 300 : -300,
          } : undefined}
          transition={{
            duration: 2,
            delay: particle.delay,
            repeat: Infinity,
            repeatDelay: 3,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}

// Regulatory Document Pipeline
function RegulatoryDocumentPipeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const documentStages = [
    { 
      id: 1, 
      title: "Research & Development", 
      icon: BookOpen, 
      documents: ["IND Application", "Study Protocols", "CMC Data"],
      status: "completed",
      position: { x: 10, y: 20 }
    },
    { 
      id: 2, 
      title: "Pre-submission Meeting", 
      icon: Users, 
      documents: ["Meeting Package", "Questions", "FDA Feedback"],
      status: "completed",
      position: { x: 35, y: 15 }
    },
    { 
      id: 3, 
      title: "Application Preparation", 
      icon: FileText, 
      documents: ["NDA/ANDA Draft", "Quality Module", "Clinical Module"],
      status: "active",
      position: { x: 65, y: 25 }
    },
    { 
      id: 4, 
      title: "Submission Review", 
      icon: Scale, 
      documents: ["FDA Review", "Information Requests", "Response Letters"],
      status: "pending",
      position: { x: 90, y: 20 }
    },
    { 
      id: 5, 
      title: "Approval & Launch", 
      icon: CheckCircle, 
      documents: ["Approval Letter", "Labeling", "Post-Market"],
      status: "pending",
      position: { x: 70, y: 60 }
    }
  ];

  const [activeStage, setActiveStage] = useState(0);
  const [flowingDocuments, setFlowingDocuments] = useState<number[]>([]);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  useEffect(() => {
    if (!isInView) return;
    
    const interval = setInterval(() => {
      setActiveStage(prev => (prev + 1) % documentStages.length);
    }, 2000);

    documentStages.forEach((_, index) => {
      setTimeout(() => {
        setFlowingDocuments(prev => [...prev, index]);
      }, index * 800);
    });

    return () => clearInterval(interval);
  }, [isInView]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return { bg: 'bg-green-500', text: 'text-green-600', border: 'border-green-400' };
      case 'active': return { bg: 'bg-blue-500', text: 'text-blue-600', border: 'border-blue-400' };
      case 'pending': return { bg: 'bg-gray-400', text: 'text-gray-500', border: 'border-gray-300' };
      default: return { bg: 'bg-gray-400', text: 'text-gray-500', border: 'border-gray-300' };
    }
  };

  return (
    <div ref={containerRef} className="relative h-[500px] w-full bg-gradient-to-br from-emerald-50 to-green-100 rounded-3xl border border-emerald-200 overflow-hidden p-8">
      {/* Pipeline Background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="pipelineGrid" width="15" height="15" patternUnits="userSpaceOnUse">
              <circle cx="7.5" cy="7.5" r="1" fill="currentColor" className="text-emerald-400" />
              <path d="M0 7.5 L15 7.5 M7.5 0 L7.5 15" stroke="currentColor" strokeWidth="0.5" className="text-green-300" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pipelineGrid)" />
        </svg>
      </div>

      {/* Pipeline Flow Lines */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="documentFlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#059669" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#10B981" stopOpacity="1" />
            <stop offset="100%" stopColor="#34D399" stopOpacity="0.8" />
          </linearGradient>
          
          <filter id="documentGlow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Main pipeline flow */}
        <motion.path
          d="M10 20 Q35 15, 65 25 Q90 20, 90 20 L70 60"
          stroke="url(#documentFlow)"
          strokeWidth="3"
          fill="none"
          filter="url(#documentGlow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 0.7 } : undefined}
          transition={{ duration: 3, delay: 0.5, ease: "easeInOut" }}
        />

        {/* Document flow indicators */}
        <motion.circle
          cx="20"
          cy="18"
          r="2"
          fill="url(#documentFlow)"
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { 
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
            cx: [20, 40, 65, 90, 70]
          } : undefined}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </svg>

      {/* Document Stage Cards */}
      {documentStages.map((stage, index) => {
        const Icon = stage.icon;
        const colors = getStatusColor(stage.status);
        const isFlowing = flowingDocuments.includes(index);
        const isCurrentActive = activeStage === index;
        
        return (
          <motion.div
            key={stage.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${stage.position.x}%`, top: `${stage.position.y}%` }}
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={isFlowing ? { opacity: 1, scale: 1, y: 0 } : undefined}
            transition={{ 
              duration: 0.8,
              delay: index * 0.6,
              type: "spring",
              stiffness: 120
            }}
            whileHover={{ scale: 1.1, y: -5 }}
          >
            <motion.div
              className={`relative bg-white rounded-2xl p-4 shadow-lg border-2 transition-all duration-500 min-w-[200px] ${
                isCurrentActive 
                  ? `${colors.border} shadow-xl` 
                  : 'border-gray-200'
              }`}
              animate={isCurrentActive ? {
                boxShadow: [
                  "0 4px 20px rgba(16, 185, 129, 0.1)",
                  "0 8px 30px rgba(16, 185, 129, 0.3)",
                  "0 4px 20px rgba(16, 185, 129, 0.1)"
                ]
              } : undefined}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {/* Stage indicator */}
              <div className="absolute -top-3 -right-3">
                <motion.div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${colors.bg}`}
                  animate={stage.status === 'active' ? {
                    scale: [1, 1.2, 1],
                    boxShadow: [
                      "0 0 0 0 rgba(16, 185, 129, 0.4)",
                      "0 0 0 8px rgba(16, 185, 129, 0)",
                      "0 0 0 0 rgba(16, 185, 129, 0.4)"
                    ]
                  } : undefined}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.5
                  }}
                >
                  <span className="text-white text-xs font-bold">{stage.id}</span>
                </motion.div>
              </div>

              {/* Icon and title */}
              <div className="flex items-start space-x-3 mb-3">
                <motion.div 
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isCurrentActive ? colors.bg : 'bg-gray-100'
                  }`}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Icon className={`w-5 h-5 ${
                    isCurrentActive ? 'text-white' : 'text-gray-400'
                  }`} />
                </motion.div>
                <div className="flex-1">
                  <h4 className={`font-bold text-sm ${
                    isCurrentActive ? colors.text : 'text-gray-600'
                  }`}>
                    {stage.title}
                  </h4>
                </div>
              </div>

              {/* Document list */}
              <div className="space-y-1">
                {stage.documents.map((doc, docIndex) => (
                  <motion.div
                    key={docIndex}
                    className="flex items-center space-x-2 text-xs"
                    initial={{ opacity: 0, x: -10 }}
                    animate={isFlowing ? { opacity: 1, x: 0 } : undefined}
                    transition={{ delay: index * 0.6 + docIndex * 0.1 + 0.5 }}
                  >
                    <motion.div
                      className={`w-2 h-2 rounded-full ${
                        isCurrentActive ? colors.bg : 'bg-gray-300'
                      }`}
                      animate={isCurrentActive ? {
                        opacity: [0.5, 1, 0.5],
                        scale: [1, 1.3, 1]
                      } : undefined}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: docIndex * 0.3
                      }}
                    />
                    <span className={
                      isCurrentActive ? colors.text : 'text-gray-500'
                    }>
                      {doc}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Status badge */}
              <motion.div
                className="absolute -bottom-2 left-4"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isFlowing ? { opacity: 1, scale: 1 } : undefined}
                transition={{ delay: index * 0.6 + 1 }}
              >
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  stage.status === 'completed' 
                    ? 'bg-green-100 text-green-700' 
                    : stage.status === 'active'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {stage.status.charAt(0).toUpperCase() + stage.status.slice(1)}
                </span>
              </motion.div>

              {/* Document flowing animation */}
              {isCurrentActive && (
                <motion.div
                  className="absolute inset-0 bg-emerald-100 rounded-2xl opacity-0"
                  animate={{ opacity: [0, 0.2, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              )}
            </motion.div>
          </motion.div>
        );
      })}

      {/* Pipeline Status Dashboard */}
      <motion.div
        className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-emerald-200"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ delay: 3 }}
      >
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-green-700 font-medium">2 Completed</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-blue-700 font-medium">1 Active</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
              <span className="text-gray-600 font-medium">2 Pending</span>
            </div>
          </div>
          <div className="text-right">
            <motion.div 
              className="text-lg font-bold text-emerald-600"
              animate={{ 
                color: ["#059669", "#10B981", "#059669"]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              60% Complete
            </motion.div>
            <div className="text-xs text-gray-600">Regulatory Pipeline</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Company-Regulator Connection Component
function RegulatoryConnection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [showConnection, setShowConnection] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setShowConnection(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <div ref={ref} className="relative py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8 }}
        >
          <AnimatedText 
            text="Bridging Companies & Regulators"
            className="text-4xl font-bold text-light-primary"
          />
          <motion.p 
            className="text-xl text-light-secondary max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : undefined}
            transition={{ delay: 1 }}
          >
            We facilitate seamless communication and compliance between pharmaceutical companies and regulatory authorities worldwide.
          </motion.p>
        </motion.div>

        <div className="relative flex items-center justify-between max-w-4xl mx-auto">
          {/* Particle Trails */}
          <ParticleTrail isActive={isInView} direction="right" />
          <ParticleTrail isActive={isInView} direction="left" />

          {/* Company Side */}
          <motion.div
            className="flex flex-col items-center space-y-4 z-10"
            initial={{ opacity: 0, x: -100, rotateY: -20 }}
            animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : undefined}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <motion.div 
              className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl"
              whileHover={{ 
                scale: 1.1,
                rotate: 5,
                boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)"
              }}
              animate={isInView ? {
                boxShadow: [
                  "0 10px 30px rgba(59, 130, 246, 0.2)",
                  "0 20px 40px rgba(59, 130, 246, 0.4)",
                  "0 10px 30px rgba(59, 130, 246, 0.2)"
                ]
              } : undefined}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Building className="w-12 h-12 text-white" />
            </motion.div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-light-primary">Pharmaceutical</h3>
              <p className="text-light-secondary">Companies</p>
            </div>
          </motion.div>

          {/* Connection Line */}
          <div className="flex-1 relative mx-8">
            <motion.div
              className="h-1 bg-gray-200 rounded-full relative overflow-hidden"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : undefined}
              transition={{ delay: 1.5 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-blue-500 to-emerald-500 rounded-full"
                initial={{ scaleX: 0 }}
                animate={showConnection ? { scaleX: 1 } : undefined}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                style={{ originX: 0.5 }}
              />
              
              {/* Pulsing effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-blue-400 rounded-full"
                animate={showConnection ? {
                  opacity: [0, 0.6, 0],
                  scaleY: [1, 1.5, 1]
                } : undefined}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>

            {/* Connection label */}
            <motion.div
              className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-lg border border-emerald-200"
              initial={{ opacity: 0, scale: 0.8, y: -10 }}
              animate={showConnection ? { opacity: 1, scale: 1, y: 0 } : undefined}
              transition={{ delay: 2.5, type: "spring" }}
            >
              <span className="text-emerald-600 font-semibold text-sm">Continuous Support</span>
            </motion.div>
          </div>

          {/* Regulator Side */}
          <motion.div
            className="flex flex-col items-center space-y-4 z-10"
            initial={{ opacity: 0, x: 100, rotateY: 20 }}
            animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : undefined}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          >
            <motion.div 
              className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-2xl"
              whileHover={{ 
                scale: 1.1,
                rotate: -5,
                boxShadow: "0 20px 40px rgba(16, 185, 129, 0.3)"
              }}
              animate={isInView ? {
                boxShadow: [
                  "0 10px 30px rgba(16, 185, 129, 0.2)",
                  "0 20px 40px rgba(16, 185, 129, 0.4)",
                  "0 10px 30px rgba(16, 185, 129, 0.2)"
                ]
              } : undefined}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              <Scale className="w-12 h-12 text-white" />
            </motion.div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-light-primary">Regulatory</h3>
              <p className="text-light-secondary">Authorities</p>
            </div>
          </motion.div>
        </div>

        {/* Support Flow Indicators */}
        <motion.div 
          className="flex justify-center space-x-8 mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={showConnection ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 3, duration: 0.8 }}
        >
          {[
            { icon: FileCheck, label: "Documentation" },
            { icon: Users, label: "Communication" },
            { icon: CheckCircle, label: "Compliance" }
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                className="flex flex-col items-center space-y-2"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={showConnection ? { opacity: 1, scale: 1 } : undefined}
                transition={{ delay: 3.5 + index * 0.2, type: "spring" }}
                whileHover={{ scale: 1.1, y: -5 }}
              >
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <Icon className="w-6 h-6 text-emerald-600" />
                </div>
                <span className="text-sm font-medium text-light-primary">{item.label}</span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}

export function RegulatorySupportPage() {
  return (
    <div className="bg-light-bg min-h-screen">
      {/* Learning Ladder Animation */}
      <LearningLadder />
      
      {/* Hero Section */}
      <section className="py-16 lg:py-20 pt-20 bg-gradient-to-br from-emerald-50 to-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center min-h-[420px]">
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div 
                className="flex items-center space-x-3"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <motion.div 
                  className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center"
                  whileHover={{ 
                    rotate: 360,
                    scale: 1.2,
                    boxShadow: "0 0 20px rgba(16, 185, 129, 0.5)"
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <FileCheck className="w-6 h-6 text-white" />
                </motion.div>
                <span className="text-emerald-600 font-semibold">Regulatory Excellence</span>
              </motion.div>
              
              <div className="space-y-4">
                <AnimatedText 
                  text="Regulatory Support"
                  className="text-4xl lg:text-5xl font-bold text-light-primary leading-tight"
                />
                <motion.p 
                  className="text-lg text-light-secondary leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 }}
                >
                  Expert regulatory support services helping pharmaceutical companies navigate 
                  complex regulatory pathways and achieve successful product approvals.
                </motion.p>
              </div>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2 }}
              >
                <motion.button 
                  className="light-button-primary px-8 py-3 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Discuss Regulatory Strategy
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
                <motion.button 
                  className="light-button-secondary px-8 py-3 border-emerald-600 text-emerald-600 hover:bg-emerald-50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Download Regulatory Guide
                </motion.button>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="relative max-w-full"
              initial={{ opacity: 0, x: 50, rotateY: -15 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <div className="w-full max-w-full overflow-hidden rounded-2xl light-shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1663323868074-c0c639a82fbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWd1bGF0b3J5JTIwY29tcGxpYW5jZSUyMGRvY3VtZW50cyUyMHBoYXJtYWNldXRpY2FsfGVufDF8fHx8MTc1NTUyODg1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Regulatory documentation and pharmaceutical compliance"
                  className="w-full h-[280px] md:h-[320px] lg:h-[360px] object-cover"
                />
              </div>
              
              {/* Floating regulatory badges */}
              <motion.div
                className="absolute -top-4 -right-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-lg"
                initial={{ opacity: 0, scale: 0.5, rotate: 45 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 1.5, duration: 0.8, type: "spring" }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <FileCheck className="w-8 h-8 text-emerald-600" />
              </motion.div>
              
              <motion.div
                className="absolute -bottom-4 -left-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-lg"
                initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 2, duration: 0.8, type: "spring" }}
                whileHover={{ scale: 1.1, rotate: -5 }}
              >
                <Globe className="w-8 h-8 text-blue-600" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Regulatory Document Pipeline */}
      <section className="py-20 bg-light-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center space-y-6 mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <AnimatedText 
              text="Regulatory Document Pipeline"
              className="text-4xl font-bold text-light-primary"
            />
            <motion.p 
              className="text-xl text-light-secondary max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
            >
              Track your regulatory submissions through every stage from development to approval with real-time pipeline monitoring.
            </motion.p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <RegulatoryDocumentPipeline />
          </motion.div>
        </div>
      </section>

      {/* Company-Regulator Connection Section */}
      <section className="bg-gradient-to-br from-gray-50 to-emerald-50">
        <RegulatoryConnection />
      </section>

      {/* Regulatory Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center space-y-4 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <AnimatedText 
              text="Regulatory Support Services"
              className="text-3xl lg:text-4xl font-bold text-light-primary"
            />
            <motion.p 
              className="text-xl text-light-secondary max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
            >
              Comprehensive regulatory support to accelerate your product development and market access.
            </motion.p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {regulatoryServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div 
                  key={index} 
                  className="pharma-card text-center space-y-6 relative overflow-hidden"
                  initial={{ 
                    opacity: 0, 
                    y: 50,
                    rotateX: -15 
                  }}
                  whileInView={{ 
                    opacity: 1, 
                    y: 0,
                    rotateX: 0
                  }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.8, 
                    delay: index * 0.2,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ 
                    y: -10,
                    scale: 1.02,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                  }}
                >
                  <motion.div 
                    className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto"
                    whileHover={{ 
                      scale: 1.2,
                      rotate: 360,
                      boxShadow: "0 0 30px rgba(16, 185, 129, 0.5)"
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-light-primary">{service.title}</h3>
                  <p className="text-light-secondary leading-relaxed">{service.description}</p>
                  
                  {/* Floating background effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-emerald-50/0 to-green-50/0 rounded-2xl -z-10"
                    whileHover={{ 
                      background: "linear-gradient(to bottom right, rgb(236 253 245 / 50%), rgb(220 252 231 / 30%))"
                    }}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rest of the sections remain the same but with enhanced animations */}
      <section className="py-16 bg-light-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="space-y-4">
                <AnimatedText 
                  text="Regulatory Expertise Areas"
                  className="text-3xl font-bold text-light-primary"
                />
                <motion.p 
                  className="text-lg text-light-secondary"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1 }}
                >
                  Our regulatory experts provide support across all aspects of pharmaceutical product development and approval.
                </motion.p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {regulatoryAreas.map((area, index) => (
                  <motion.div 
                    key={index} 
                    className="flex items-center space-x-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 10, scale: 1.02 }}
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -90 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                      whileHover={{ scale: 1.3, rotate: 360 }}
                    >
                      <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    </motion.div>
                    <span className="text-light-primary font-medium">{area}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="light-card bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-200"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 10px 30px rgba(16, 185, 129, 0.15)"
                }}
              >
                <h3 className="text-xl font-bold text-light-primary mb-4">Regulatory Intelligence</h3>
                <div className="space-y-3">
                  <motion.div 
                    className="flex items-center space-x-3"
                    whileHover={{ x: 5 }}
                  >
                    <motion.div 
                      className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center"
                      whileHover={{ rotate: 360, scale: 1.2 }}
                    >
                      <AlertCircle className="w-4 h-4 text-white" />
                    </motion.div>
                    <div>
                      <div className="font-semibold text-light-primary">Regulatory Updates</div>
                      <div className="text-sm text-light-secondary">Stay current with changing regulations</div>
                    </div>
                  </motion.div>
                  <motion.div 
                    className="flex items-center space-x-3"
                    whileHover={{ x: 5 }}
                  >
                    <motion.div 
                      className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center"
                      whileHover={{ rotate: 360, scale: 1.2 }}
                    >
                      <Globe className="w-4 h-4 text-white" />
                    </motion.div>
                    <div>
                      <div className="font-semibold text-light-primary">Global Monitoring</div>
                      <div className="text-sm text-light-secondary">Track regulatory changes worldwide</div>
                    </div>
                  </motion.div>
                  <motion.div 
                    className="flex items-center space-x-3"
                    whileHover={{ x: 5 }}
                  >
                    <motion.div 
                      className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center"
                      whileHover={{ rotate: 360, scale: 1.2 }}
                    >
                      <BookOpen className="w-4 h-4 text-white" />
                    </motion.div>
                    <div>
                      <div className="font-semibold text-light-primary">Impact Assessment</div>
                      <div className="text-sm text-light-secondary">Evaluate regulatory impact on products</div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Global Markets - Enhanced */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center space-y-4 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <AnimatedText 
              text="Global Market Access"
              className="text-3xl font-bold text-light-primary"
            />
            <motion.p 
              className="text-xl text-light-secondary max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
            >
              Navigate regulatory requirements across major pharmaceutical markets worldwide.
            </motion.p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {globalMarkets.map((market, index) => (
              <motion.div 
                key={index} 
                className="pharma-card space-y-4"
                initial={{ opacity: 0, y: 50, rotateY: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.2,
                  type: "spring"
                }}
                whileHover={{ 
                  y: -5,
                  boxShadow: "0 15px 35px rgba(0,0,0,0.1)"
                }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-light-primary">{market.region}</h3>
                  <motion.div 
                    className="text-sm font-semibold text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full"
                    whileHover={{ scale: 1.05 }}
                  >
                    {market.authority}
                  </motion.div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-light-primary">Key Specialties:</h4>
                  <ul className="space-y-1">
                    {market.specialties.map((specialty, idx) => (
                      <motion.li 
                        key={idx} 
                        className="text-sm text-light-secondary flex items-center space-x-2"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 + idx * 0.1 }}
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>{specialty}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline - Enhanced */}
      <section className="py-16 bg-light-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center space-y-4 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <AnimatedText 
              text="Regulatory Support Process"
              className="text-3xl font-bold text-light-primary"
            />
            <motion.p 
              className="text-xl text-light-secondary"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
            >
              Our structured approach to regulatory support ensures successful outcomes.
            </motion.p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Strategic Planning", desc: "Develop regulatory strategy and timeline" },
              { step: "02", title: "Documentation", desc: "Prepare regulatory submission documents" },
              { step: "03", title: "Submission", desc: "Submit applications to regulatory authorities" },
              { step: "04", title: "Support", desc: "Ongoing support through approval process" }
            ].map((phase, index) => (
              <motion.div 
                key={index} 
                className="text-center space-y-4"
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 120
                }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <motion.div 
                  className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold"
                  whileHover={{ 
                    rotate: 360,
                    boxShadow: "0 10px 30px rgba(16, 185, 129, 0.3)"
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {phase.step}
                </motion.div>
                <h3 className="text-lg font-bold text-light-primary">{phase.title}</h3>
                <p className="text-light-secondary text-sm">{phase.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-emerald-600 to-green-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <AnimatedText 
              text="Accelerate Your Regulatory Success"
              className="text-3xl font-bold text-white"
            />
            <motion.p 
              className="text-xl text-emerald-100"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.5 }}
            >
              Let our regulatory experts guide you through complex approval processes 
              and help you achieve faster market access.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 2 }}
            >
              <motion.button 
                className="bg-white text-emerald-600 font-semibold px-8 py-3 rounded-xl hover:bg-emerald-50 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule Regulatory Consultation
              </motion.button>
              <motion.button 
                className="border-2 border-white text-white font-semibold px-8 py-3 rounded-xl hover:bg-white hover:text-emerald-600 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Download Market Access Guide
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}