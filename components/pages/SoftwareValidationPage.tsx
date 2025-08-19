import { CheckSquare, Database, Settings, Monitor, ArrowRight, CheckCircle, Code, Shield, Cpu, Server, GitBranch, Zap } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { AnimatedText } from "../animations/ScrollAnimations";
import { LearningLadder } from "../animations/LearningLadder";

const validationServices = [
  {
    icon: Database,
    title: "Computer System Validation",
    description: "Comprehensive CSV services ensuring accuracy, reliability, consistent performance and capability to identify invalid or modified records."
  },
  {
    icon: Settings,
    title: "Legacy System Upgradation",
    description: "Expert upgradation of legacy systems with complete validation documentation and regulatory compliance."
  },
  {
    icon: Code,
    title: "PLC and SCADA Validation",
    description: "Validation of PLC and SCADA systems as per GAMP requirements ensuring complete automation compliance."
  }
];

const systemTypes = [
  "Application Software Validation (GAMP & EU ANNEX 11)",
  "PLC and SCADA Systems",
  "EMS/BMS Qualification Systems",
  "Manufacturing Execution Systems (MES)",
  "Laboratory Information Systems (LIMS)",
  "Enterprise Resource Planning (ERP)",
  "Electronic Batch Records (EBR)",
  "Document Management Systems",
  "Distributed Control Systems (DCS)",
  "Quality Management Systems",
  "Environmental Monitoring Systems",
  "All Type Computerized Systems"
];

const validationPhases = [
  {
    phase: "Analysis",
    title: "Requirement Analysis",
    description: "Work with you to define clear and precise user and system requirements for comprehensive validation.",
    deliverables: ["Requirements Documentation", "System Impact Assessment", "User Requirements Specification"]
  },
  {
    phase: "Planning",
    title: "Risk Management & Validation Planning",
    description: "Conduct thorough risk assessments and create detailed validation plans outlining scope and strategy.",
    deliverables: ["Risk Assessment Reports", "Validation Master Plan", "GAP Assessment Reports"]
  },
  {
    phase: "Testing",
    title: "System Testing & Documentation",
    description: "Comprehensive testing procedures including IQ/OQ/PQ with meticulous documentation providing clear audit trails.",
    deliverables: ["IQ/OQ/PQ Protocols", "Test Execution Records", "Validation Reports"]
  }
];

// Refined Progress Line Component
function ValidationProgressLine() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setProgress(100);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <div ref={ref} className="absolute top-1/2 left-0 right-0 h-0.5 -translate-y-0.5 pointer-events-none">
      <div className="relative h-full max-w-5xl mx-auto">
        {/* Background line */}
        <div className="absolute inset-0 bg-gray-200 rounded-full" />
        
        {/* Progress fill */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ 
            duration: 2, 
            ease: "easeInOut",
            delay: 0.5
          }}
        />
        
        {/* Glowing effect */}
        <motion.div
          className="absolute inset-0 bg-indigo-400 rounded-full opacity-50 blur-sm"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ 
            duration: 2, 
            ease: "easeInOut",
            delay: 0.7
          }}
        />
      </div>
    </div>
  );
}

// Refined Flowchart Step with Precise Slide Animation
function FlowchartStep({ 
  phase, 
  index, 
  total 
}: { 
  phase: typeof validationPhases[0]; 
  index: number; 
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [isValidated, setIsValidated] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setIsValidated(true);
      }, 800 + index * 300);
      return () => clearTimeout(timer);
    }
  }, [isInView, index]);

  return (
    <motion.div
      ref={ref}
      className="relative"
      initial={{ 
        opacity: 0, 
        x: -60
      }}
      animate={isInView ? { 
        opacity: 1, 
        x: 0
      } : undefined}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.2,
        ease: "easeOut"
      }}
    >
      <motion.div 
        className="pharma-card space-y-6 relative overflow-hidden border-2 border-transparent"
        animate={isValidated ? { 
          borderColor: "rgba(79, 70, 229, 0.3)",
          boxShadow: [
            "0 4px 16px rgba(0,0,0,0.08)",
            "0 4px 16px rgba(79, 70, 229, 0.15)",
            "0 4px 16px rgba(0,0,0,0.08)"
          ]
        } : undefined}
        transition={{ 
          duration: 1.5,
          repeat: isValidated ? Infinity : 0,
          repeatType: "reverse"
        }}
        whileHover={{ 
          y: -5,
          boxShadow: "0 8px 25px rgba(79, 70, 229, 0.2)"
        }}
      >
        {/* Validation Glow Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-indigo-50/0 to-indigo-100/0 rounded-2xl"
          animate={isValidated ? {
            background: [
              "linear-gradient(135deg, rgba(238, 242, 255, 0) 0%, rgba(199, 210, 254, 0) 100%)",
              "linear-gradient(135deg, rgba(238, 242, 255, 0.3) 0%, rgba(199, 210, 254, 0.2) 100%)",
              "linear-gradient(135deg, rgba(238, 242, 255, 0) 0%, rgba(199, 210, 254, 0) 100%)"
            ]
          } : undefined}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <div className="flex items-center justify-between relative z-10">
          <motion.div 
            className="w-12 h-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center text-lg font-bold"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : undefined}
            transition={{ 
              delay: index * 0.2 + 0.3, 
              duration: 0.4,
              ease: "easeOut"
            }}
            whileHover={{ 
              scale: 1.1,
              boxShadow: "0 0 20px rgba(79, 70, 229, 0.4)"
            }}
          >
            {index + 1}
          </motion.div>
          
          <motion.div 
            className="text-sm font-semibold text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full"
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : undefined}
            transition={{ delay: index * 0.2 + 0.4, duration: 0.4 }}
          >
            {phase.phase}
          </motion.div>
        </div>
        
        <div className="space-y-3 relative z-10">
          <motion.h3 
            className="text-xl font-bold text-light-primary"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: index * 0.2 + 0.5, duration: 0.4 }}
          >
            {phase.title}
          </motion.h3>
          <motion.p 
            className="text-light-secondary leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: index * 0.2 + 0.6, duration: 0.4 }}
          >
            {phase.description}
          </motion.p>
        </div>
        
        <div className="space-y-2 relative z-10">
          <motion.h4 
            className="font-semibold text-light-primary"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : undefined}
            transition={{ delay: index * 0.2 + 0.7, duration: 0.4 }}
          >
            Key Deliverables:
          </motion.h4>
          <ul className="space-y-1">
            {phase.deliverables.map((deliverable, idx) => (
              <motion.li 
                key={idx} 
                className="text-sm text-light-secondary flex items-center space-x-2"
                initial={{ opacity: 0, x: -15 }}
                animate={isInView ? { opacity: 1, x: 0 } : undefined}
                transition={{ delay: index * 0.2 + 0.8 + idx * 0.1, duration: 0.4 }}
              >
                <ValidationIcon delay={index * 0.2 + 0.9 + idx * 0.1} />
                <span>{deliverable}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Refined Validation Icon - Clean Fade + Scale
function ValidationIcon({ delay = 0 }: { delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 1 });

  return (
    <motion.div
      ref={ref}
      initial={{ 
        opacity: 0, 
        scale: 0
      }}
      animate={isInView ? { 
        opacity: 1, 
        scale: 1
      } : undefined}
      transition={{ 
        duration: 0.4, 
        delay,
        ease: "easeOut"
      }}
      whileHover={{ 
        scale: 1.2
      }}
    >
      <CheckCircle className="w-4 h-4 text-indigo-600 flex-shrink-0" />
    </motion.div>
  );
}

// Refined Shield Icon for Enhanced Effects
function ValidationShield({ delay = 0 }: { delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 1 });

  return (
    <motion.div
      ref={ref}
      initial={{ 
        opacity: 0, 
        scale: 0
      }}
      animate={isInView ? { 
        opacity: 1, 
        scale: 1
      } : undefined}
      transition={{ 
        duration: 0.4, 
        delay,
        ease: "easeOut"
      }}
      whileHover={{ 
        scale: 1.2
      }}
    >
      <Shield className="w-4 h-4 text-green-600 flex-shrink-0" />
    </motion.div>
  );
}

// Validation Circuit Animation Component
function ValidationCircuit() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });
  
  const [activatedNodes, setActivatedNodes] = useState<number[]>([]);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  // Circuit nodes representing validation steps
  const nodes = [
    { x: 10, y: 20, label: "Requirements", icon: Database },
    { x: 35, y: 15, label: "Risk Assessment", icon: Shield },
    { x: 65, y: 25, label: "Testing", icon: Code },
    { x: 90, y: 20, label: "Documentation", icon: CheckSquare },
    { x: 20, y: 60, label: "IQ", icon: Settings },
    { x: 50, y: 70, label: "OQ", icon: Monitor },
    { x: 80, y: 65, label: "PQ", icon: CheckCircle }
  ];

  const connections = [
    { from: 0, to: 1, progress: useTransform(scrollYProgress, [0, 0.15], [0, 1]) },
    { from: 1, to: 2, progress: useTransform(scrollYProgress, [0.15, 0.3], [0, 1]) },
    { from: 2, to: 3, progress: useTransform(scrollYProgress, [0.3, 0.45], [0, 1]) },
    { from: 0, to: 4, progress: useTransform(scrollYProgress, [0.45, 0.6], [0, 1]) },
    { from: 4, to: 5, progress: useTransform(scrollYProgress, [0.6, 0.75], [0, 1]) },
    { from: 5, to: 6, progress: useTransform(scrollYProgress, [0.75, 0.9], [0, 1]) },
    { from: 2, to: 5, progress: useTransform(scrollYProgress, [0.3, 0.6], [0, 1]) }
  ];

  useEffect(() => {
    if (!isInView) return;
    
    nodes.forEach((_, index) => {
      setTimeout(() => {
        setActivatedNodes(prev => [...prev, index]);
      }, index * 300);
    });
  }, [isInView]);

  return (
    <div ref={containerRef} className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl border border-indigo-200">
      {/* Circuit Background */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="circuitGrid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-indigo-300"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuitGrid)" />
        </svg>
      </div>

      {/* Circuit Connections */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="validationGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#06B6D4" stopOpacity="1" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.8" />
          </linearGradient>
          
          <filter id="validationBlur">
            <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {connections.map((connection, index) => {
          const fromNode = nodes[connection.from];
          const toNode = nodes[connection.to];
          
          return (
            <motion.line
              key={index}
              x1={fromNode.x}
              y1={fromNode.y}
              x2={toNode.x}
              y2={toNode.y}
              stroke="url(#validationGlow)"
              strokeWidth="2"
              filter="url(#validationBlur)"
              initial={{ pathLength: 0 }}
              style={{ 
                pathLength: connection.progress,
                willChange: "stroke-dasharray"
              }}
            />
          );
        })}
      </svg>

      {/* Circuit Nodes */}
      {nodes.map((node, index) => {
        const Icon = node.icon;
        const isActivated = activatedNodes.includes(index);
        
        return (
          <motion.div
            key={index}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            initial={{ scale: 0, opacity: 0 }}
            animate={isActivated ? { scale: 1, opacity: 1 } : undefined}
            transition={{ 
              duration: 0.6,
              delay: index * 0.2,
              type: "spring",
              stiffness: 200
            }}
          >
            <motion.div
              className={`relative w-12 h-12 rounded-xl flex items-center justify-center border-2 transition-all duration-300 ${
                isActivated 
                  ? 'bg-white border-indigo-500 shadow-lg shadow-indigo-500/30' 
                  : 'bg-gray-100 border-gray-300'
              }`}
              animate={isActivated ? {
                boxShadow: [
                  "0 0 0 0 rgba(79, 70, 229, 0.4)",
                  "0 0 0 8px rgba(79, 70, 229, 0)",
                  "0 0 0 0 rgba(79, 70, 229, 0.4)"
                ]
              } : undefined}
              transition={{
                duration: 2,
                repeat: isActivated ? Infinity : 0,
                ease: "easeInOut"
              }}
              whileHover={{ scale: 1.1 }}
            >
              <Icon className={`w-5 h-5 ${isActivated ? 'text-indigo-600' : 'text-gray-400'}`} />
              
              {/* Pulsing center */}
              <motion.div
                className={`absolute inset-2 rounded-lg ${isActivated ? 'bg-indigo-500' : 'bg-transparent'}`}
                animate={isActivated ? {
                  opacity: [0, 0.3, 0],
                  scale: [0.8, 1.2, 0.8]
                } : undefined}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: index * 0.1
                }}
              />
            </motion.div>

            {/* Node label */}
            <motion.div
              className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2"
              initial={{ opacity: 0, y: -10 }}
              animate={isActivated ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: index * 0.2 + 0.3 }}
            >
              <span className={`text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap ${
                isActivated 
                  ? 'text-indigo-600 bg-indigo-100' 
                  : 'text-gray-400 bg-gray-100'
              }`}>
                {node.label}
              </span>
            </motion.div>
          </motion.div>
        );
      })}

      {/* Status indicator */}
      <motion.div
        className="absolute top-4 right-4 flex items-center space-x-2"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={activatedNodes.length > 0 ? { opacity: 1, scale: 1 } : undefined}
        transition={{ delay: 1 }}
      >
        <motion.div
          className={`w-2 h-2 rounded-full ${activatedNodes.length === nodes.length ? 'bg-green-400' : 'bg-indigo-400'}`}
          animate={{
            boxShadow: [
              "0 0 0 0 rgba(34, 197, 94, 0.4)",
              "0 0 0 6px rgba(34, 197, 94, 0)",
              "0 0 0 0 rgba(34, 197, 94, 0.4)"
            ]
          }}
          transition={{
            duration: 2,
            repeat: Infinity
          }}
        />
        <span className="text-xs font-medium text-indigo-600">
          {activatedNodes.length === nodes.length ? 'Validation Complete' : 'Validating...'}
        </span>
      </motion.div>
    </div>
  );
}

export function SoftwareValidationPage() {
  return (
    <div className="bg-light-bg min-h-screen">
      {/* Learning Ladder Animation */}
      <LearningLadder />
      
      {/* Hero Section - Refined */}
      <section className="py-16 lg:py-20 pt-20 bg-gradient-to-br from-indigo-50 to-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center min-h-[420px]">
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div 
                className="flex items-center space-x-3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
              >
                <motion.div 
                  className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center"
                  whileHover={{ 
                    scale: 1.1,
                    boxShadow: "0 0 20px rgba(79, 70, 229, 0.4)"
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <CheckSquare className="w-6 h-6 text-white" />
                </motion.div>
                <span className="text-indigo-600 font-semibold">System Validation</span>
              </motion.div>
              
              <div className="space-y-4">
                <motion.h1 
                  className="text-4xl lg:text-5xl font-bold text-light-primary leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
                >
                  Computer Software
                  <span className="block text-indigo-600">Validation</span>
                </motion.h1>
                <motion.p 
                  className="text-lg text-light-secondary leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
                >
                  Validation of computer systems is essential to confirm their accuracy, reliability, 
                  consistent performance as intended, and capability to identify invalid or modified records. 
                  Our CSV specialists ensure complete compliance with electronic record standards.
                </motion.p>
              </div>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
              >
                <motion.button 
                  className="light-button-primary px-8 py-3 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Start Validation Project
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
                <motion.button 
                  className="light-button-secondary px-8 py-3 border-indigo-600 text-indigo-600 hover:bg-indigo-50"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Download GAMP 5 Guide
                </motion.button>
              </motion.div>
              
              <motion.div 
                className="flex items-center gap-6 pt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
              >
                <div className="flex items-center gap-2">
                  <ValidationShield delay={1.4} />
                  <span className="text-light-secondary">21 CFR Part 11</span>
                </div>
                <div className="flex items-center gap-2">
                  <ValidationShield delay={1.6} />
                  <span className="text-light-secondary">GAMP 5 Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <ValidationShield delay={1.8} />
                  <span className="text-light-secondary">Risk-Based Approach</span>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="relative max-w-full"
              initial={{ opacity: 0, x: 30, rotateY: -10 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            >
              <div className="w-full max-w-full overflow-hidden rounded-2xl light-shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1669023414162-5bb06bbff0ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxjb21wdXRlciUyMHN5c3RlbSUyMHZhbGlkYXRpb258ZW58MXx8fHwxNzU1NTI4NzQ1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Computer system validation in pharmaceutical environment"
                  className="w-full h-[280px] md:h-[320px] lg:h-[360px] object-cover"
                />
              </div>
              
              {/* Refined floating badges */}
              <motion.div
                className="absolute -top-4 -right-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, duration: 0.6, ease: "easeOut" }}
                whileHover={{ scale: 1.05 }}
              >
                <CheckCircle className="w-8 h-8 text-green-500" />
              </motion.div>
              
              <motion.div
                className="absolute -bottom-4 -left-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4, duration: 0.6, ease: "easeOut" }}
                whileHover={{ scale: 1.05 }}
              >
                <Database className="w-8 h-8 text-indigo-600" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Validation Circuit Animation */}
      <section className="py-16 bg-light-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center space-y-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <AnimatedText 
              text="Validation Process Flow"
              className="text-3xl lg:text-4xl font-bold text-light-primary"
            />
            <motion.p 
              className="text-xl text-light-secondary max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              Real-time visualization of our comprehensive validation workflow with interconnected validation steps.
            </motion.p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <ValidationCircuit />
          </motion.div>
        </div>
      </section>

      {/* Validation Services - Refined */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center space-y-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <AnimatedText 
              text="Validation Services"
              className="text-3xl lg:text-4xl font-bold text-light-primary"
            />
            <motion.p 
              className="text-xl text-light-secondary max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              Comprehensive computer system validation services following industry best practices and regulatory guidelines.
            </motion.p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {validationServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div 
                  key={index}
                  className="pharma-card text-center space-y-6"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.15,
                    ease: "easeOut"
                  }}
                  whileHover={{ 
                    y: -8,
                    boxShadow: "0 12px 30px rgba(79, 70, 229, 0.15)"
                  }}
                >
                  <motion.div 
                    className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto"
                    whileHover={{ 
                      scale: 1.1,
                      boxShadow: "0 0 25px rgba(79, 70, 229, 0.4)"
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-light-primary">{service.title}</h3>
                  <p className="text-light-secondary leading-relaxed">{service.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* System Types - Refined */}
      <section className="py-16 bg-light-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="space-y-4">
                <AnimatedText 
                  text="System Types We Validate"
                  className="text-3xl font-bold text-light-primary"
                />
                <motion.p 
                  className="text-lg text-light-secondary"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                >
                  We provide validation services for all types of computerized systems used in pharmaceutical operations.
                </motion.p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {systemTypes.map((system, index) => (
                  <motion.div 
                    key={index} 
                    className="flex items-center space-x-3"
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      delay: index * 0.05, 
                      duration: 0.4,
                      ease: "easeOut"
                    }}
                    whileHover={{ x: 5 }}
                  >
                    <ValidationIcon delay={index * 0.05 + 0.2} />
                    <span className="text-light-primary font-medium">{system}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div 
                className="light-card bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-200"
                whileHover={{ 
                  scale: 1.01,
                  boxShadow: "0 8px 25px rgba(79, 70, 229, 0.12)"
                }}
              >
                <h3 className="text-xl font-bold text-light-primary mb-4">Validation Approach</h3>
                <div className="space-y-3">
                  <motion.div 
                    className="flex items-center space-x-3"
                    whileHover={{ x: 3 }}
                  >
                    <motion.div 
                      className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Monitor className="w-4 h-4 text-white" />
                    </motion.div>
                    <div>
                      <div className="font-semibold text-light-primary">Risk-Based Validation</div>
                      <div className="text-sm text-light-secondary">GAMP 5 category-based approach</div>
                    </div>
                  </motion.div>
                  <motion.div 
                    className="flex items-center space-x-3"
                    whileHover={{ x: 3 }}
                  >
                    <motion.div 
                      className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Database className="w-4 h-4 text-white" />
                    </motion.div>
                    <div>
                      <div className="font-semibold text-light-primary">Data Integrity Focus</div>
                      <div className="text-sm text-light-secondary">ALCOA+ principles implementation</div>
                    </div>
                  </motion.div>
                  <motion.div 
                    className="flex items-center space-x-3"
                    whileHover={{ x: 3 }}
                  >
                    <motion.div 
                      className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                    >
                      <CheckSquare className="w-4 h-4 text-white" />
                    </motion.div>
                    <div>
                      <div className="font-semibold text-light-primary">Lifecycle Management</div>
                      <div className="text-sm text-light-secondary">Continuous validation maintenance</div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Validation Process - Refined Flowchart with Progress Line */}
      <section className="py-16 relative">
        <ValidationProgressLine />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center space-y-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <AnimatedText 
              text="Our Validation Process"
              className="text-3xl font-bold text-light-primary"
            />
            <motion.p 
              className="text-xl text-light-secondary max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              Structured approach ensuring comprehensive validation with complete documentation.
            </motion.p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {validationPhases.map((phase, index) => (
              <FlowchartStep 
                key={index}
                phase={phase}
                index={index}
                total={validationPhases.length}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Refined */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <AnimatedText 
              text="Validate Your Systems with Confidence"
              className="text-3xl font-bold text-white"
            />
            <motion.p 
              className="text-xl text-indigo-100"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              Ensure regulatory compliance and system reliability with our expert validation services. 
              Contact us to discuss your validation requirements.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              <motion.button 
                className="bg-white text-indigo-600 font-semibold px-8 py-3 rounded-xl hover:bg-indigo-50 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Start Validation Project
              </motion.button>
              <motion.button 
                className="border-2 border-white text-white font-semibold px-8 py-3 rounded-xl hover:bg-white hover:text-indigo-600 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Download Validation Template
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}