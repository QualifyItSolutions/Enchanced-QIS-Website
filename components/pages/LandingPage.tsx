import { Shield, Users, Award, ArrowRight, CheckCircle, Building, Zap, Target, Globe, BookOpen, Database, Settings, FileCheck, Sparkles, Cpu, Layers, Hexagon } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, useInView, useMotionValue, useAnimationFrame } from "motion/react";
import { AnimatedText } from "../animations/ScrollAnimations";

// Enhanced Futuristic Scroll Progress Indicator
function FuturisticScrollProgressIndicator() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="fixed top-0 left-0 right-0 h-2 z-50 overflow-hidden">
      <motion.div
        className="h-full bg-gradient-to-r from-dark-cta via-dark-positive to-purple-600 origin-left relative"
        style={{ scaleX }}
      >
        {/* Futuristic glow effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 opacity-75 blur-sm"
          animate={{
            opacity: [0.3, 0.8, 0.3]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Scanning line effect */}
        <motion.div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg shadow-cyan-400/50"
          style={{ left: useTransform(scaleX, [0, 1], ["0%", "100%"]) }}
        />
      </motion.div>
    </div>
  );
}

// Advanced Holographic Button Component
function HolographicButton({ children, className, variant = "primary", ...props }: any) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.1);
    y.set((e.clientY - centerY) * 0.1);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyles = variant === "primary" 
    ? "bg-gradient-to-r from-dark-cta via-blue-600 to-dark-positive text-white"
    : "border-2 border-dark-cta text-dark-cta bg-transparent";

  return (
    <motion.button
      ref={ref}
      className={`${baseStyles} px-8 py-4 rounded-xl font-semibold transition-all duration-300 group relative overflow-hidden ${className}`}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      {...props}
    >
      {/* Holographic scanning effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ x: "-100%" }}
        animate={{ x: "100%" }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 3,
          ease: "linear"
        }}
      />
      
      {/* Glitch effect overlay */}
      <motion.div
        className="absolute inset-0 bg-cyan-400/10"
        animate={{
          opacity: [0, 1, 0],
          scale: [1, 1.02, 1]
        }}
        transition={{
          duration: 0.1,
          repeat: Infinity,
          repeatDelay: 5,
          repeatType: "mirror"
        }}
      />
      
      {/* Content */}
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>

      {/* Futuristic border glow */}
      <motion.div
        className="absolute inset-0 rounded-xl border-2 border-cyan-400/0 group-hover:border-cyan-400/50 transition-all duration-300"
        animate={{
          boxShadow: [
            "0 0 0px rgba(34, 211, 238, 0)",
            "0 0 20px rgba(34, 211, 238, 0.3)",
            "0 0 0px rgba(34, 211, 238, 0)"
          ]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.button>
  );
}

// Advanced Futuristic Animated Background
function FuturisticAnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  // Advanced particle system
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: i * 0.05,
    duration: 4 + Math.random() * 6,
    size: 0.5 + Math.random() * 2,
    color: i % 3 === 0 ? "cyan" : i % 3 === 1 ? "blue" : "purple"
  }));

  // Neural network nodes
  const nodes = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: 10 + (i % 4) * 25,
    y: 15 + Math.floor(i / 4) * 25,
    connections: i < 8 ? [i + 4] : []
  }));

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Futuristic Grid Layers with Neon Effect */}
      <motion.div 
        className="absolute inset-0 opacity-8"
        style={{ y: y1, scale }}
      >
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="futuristicGrid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="url(#gridGradient)" strokeWidth="0.5"/>
            </pattern>
            <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3"/>
              <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.5"/>
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3"/>
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#futuristicGrid)" />
        </svg>
      </motion.div>

      {/* Holographic Hexagonal Pattern */}
      <motion.div 
        className="absolute inset-0 opacity-6"
        style={{ y: y2 }}
      >
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="hexPattern" width="8" height="8" patternUnits="userSpaceOnUse">
              <polygon points="4,1 7,2.5 7,5.5 4,7 1,5.5 1,2.5" fill="none" stroke="#06b6d4" strokeWidth="0.3" opacity="0.4"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hexPattern)" />
        </svg>
      </motion.div>

      {/* Advanced Neural Network Connections */}
      <motion.svg 
        className="absolute inset-0 w-full h-full opacity-20"
        style={{ y: y3 }}
        viewBox="0 0 100 100"
      >
        {nodes.map((node) =>
          node.connections.map((targetId) => {
            const target = nodes[targetId];
            return (
              <motion.line
                key={`${node.id}-${targetId}`}
                x1={node.x}
                y1={node.y}
                x2={target.x}
                y2={target.y}
                stroke="url(#connectionGradient)"
                strokeWidth="0.5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  duration: 2,
                  delay: node.id * 0.2,
                  repeat: Infinity,
                  repeatType: "reverse",
                  repeatDelay: 1
                }}
              />
            );
          })
        )}
        {nodes.map((node) => (
          <motion.circle
            key={node.id}
            cx={node.x}
            cy={node.y}
            r="1"
            fill="#06b6d4"
            animate={{
              r: [0.5, 1.5, 0.5],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 3,
              delay: node.id * 0.1,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
        <defs>
          <linearGradient id="connectionGradient">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8"/>
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="1"/>
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8"/>
          </linearGradient>
        </defs>
      </motion.svg>

      {/* Advanced Floating Geometric Shapes */}
      <motion.div 
        className="absolute top-20 left-16 w-32 h-32 border-2 border-cyan-400/30 rounded-xl"
        style={{ y: y2, rotate }}
        animate={{ 
          scale: [1, 1.2, 1],
          borderColor: ["rgba(6, 182, 212, 0.3)", "rgba(59, 130, 246, 0.5)", "rgba(139, 92, 246, 0.4)", "rgba(6, 182, 212, 0.3)"],
          boxShadow: [
            "0 0 0px rgba(6, 182, 212, 0)",
            "0 0 30px rgba(6, 182, 212, 0.5)",
            "0 0 0px rgba(6, 182, 212, 0)"
          ]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Inner rotating element */}
        <motion.div
          className="absolute inset-4 border border-blue-400/40 rounded-lg"
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      <motion.div 
        className="absolute top-64 right-20 w-24 h-24 bg-gradient-to-br from-cyan-400/20 via-blue-500/20 to-purple-500/20 rounded-full backdrop-blur-sm"
        style={{ y: y1 }}
        animate={{ 
          scale: [1, 1.4, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ 
          duration: 12, 
          repeat: Infinity,
          delay: 1,
          ease: "easeInOut"
        }}
      >
        {/* Pulsing core */}
        <motion.div
          className="absolute inset-2 bg-cyan-400/30 rounded-full"
          animate={{
            scale: [0.8, 1.2, 0.8],
            opacity: [0.3, 0.8, 0.3]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      <motion.div 
        className="absolute bottom-40 left-1/3 w-20 h-20 border-2 border-purple-400/40"
        style={{ y: y3, rotate: rotate }}
        animate={{ 
          borderRadius: ["0%", "50%", "0%"],
          scale: [1, 1.3, 1],
          borderColor: ["rgba(139, 92, 246, 0.4)", "rgba(6, 182, 212, 0.6)", "rgba(59, 130, 246, 0.5)", "rgba(139, 92, 246, 0.4)"]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity,
          delay: 2,
          ease: "easeInOut"
        }}
      />

      {/* Advanced Orbital Holographic Elements */}
      <motion.div 
        className="absolute top-1/2 left-1/2 w-96 h-96 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ y: y2 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <motion.div 
          className="absolute -top-4 left-1/2 w-8 h-8 -translate-x-1/2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
          animate={{ 
            boxShadow: [
              "0 0 0 0 rgba(6, 182, 212, 0.7)",
              "0 0 0 15px rgba(6, 182, 212, 0)",
              "0 0 0 0 rgba(6, 182, 212, 0.7)"
            ],
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        {/* Orbital ring with neon effect */}
        <motion.div
          className="absolute inset-0 border border-cyan-400/20 rounded-full"
          animate={{
            borderColor: ["rgba(6, 182, 212, 0.2)", "rgba(59, 130, 246, 0.4)", "rgba(139, 92, 246, 0.3)", "rgba(6, 182, 212, 0.2)"]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </motion.div>

      <motion.div 
        className="absolute top-1/2 left-1/2 w-72 h-72 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ y: y1 }}
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        <motion.div 
          className="absolute -top-3 left-1/2 w-6 h-6 -translate-x-1/2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full"
          animate={{ 
            scale: [1, 1.8, 1],
            opacity: [0.6, 1, 0.6],
            boxShadow: [
              "0 0 0px rgba(139, 92, 246, 0)",
              "0 0 20px rgba(139, 92, 246, 0.8)",
              "0 0 0px rgba(139, 92, 246, 0)"
            ]
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        
        <motion.div
          className="absolute inset-0 border border-purple-400/25 rounded-full"
          animate={{
            borderColor: ["rgba(139, 92, 246, 0.25)", "rgba(236, 72, 153, 0.4)", "rgba(6, 182, 212, 0.3)", "rgba(139, 92, 246, 0.25)"]
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </motion.div>

      {/* Enhanced Particle System with AI-like Behavior */}
      {particles.map((particle) => (
        <motion.div
          key={`particle-${particle.id}`}
          className={`absolute rounded-full ${
            particle.color === "cyan" ? "bg-cyan-400/40" :
            particle.color === "blue" ? "bg-blue-500/40" : "bg-purple-500/40"
          }`}
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            y: particle.id % 2 === 0 ? y1 : y2,
            filter: "blur(0.5px)"
          }}
          animate={{
            y: [0, -150, 0],
            x: [0, Math.sin(particle.id) * 30, 0],
            opacity: [0, 1, 0],
            scale: [0.5, 2, 0.5],
            rotate: [0, 360]
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Quantum Field Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-transparent to-purple-500/5"
        animate={{
          opacity: [0.05, 0.15, 0.05]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

// Futuristic Section Reveal with Morphing Effects
function FuturisticScrollRevealSection({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ 
        opacity: 0, 
        y: 60, 
        scale: 0.9,
        rotateX: -15,
        filter: "blur(10px)"
      }}
      animate={isInView ? { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        rotateX: 0,
        filter: "blur(0px)"
      } : undefined}
      transition={{ 
        duration: 1.2, 
        delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
    >
      {children}
    </motion.div>
  );
}

// Holographic Interactive Elements
function HolographicInteractiveElements() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const x1 = useTransform(mouseX, [0, window.innerWidth], [-30, 30]);
  const y1 = useTransform(mouseY, [0, window.innerHeight], [-30, 30]);
  const x2 = useTransform(mouseX, [0, window.innerWidth], [30, -30]);
  const y2 = useTransform(mouseY, [0, window.innerHeight], [30, -30]);

  return (
    <div className="absolute inset-0 pointer-events-none">
      <motion.div
        className="absolute top-1/4 left-1/4 w-12 h-12 rounded-full backdrop-blur-sm border border-cyan-400/30"
        style={{ x: x1, y: y1 }}
        animate={{ 
          scale: [1, 1.8, 1],
          opacity: [0.3, 0.8, 0.3],
          borderColor: ["rgba(6, 182, 212, 0.3)", "rgba(59, 130, 246, 0.5)", "rgba(139, 92, 246, 0.4)", "rgba(6, 182, 212, 0.3)"]
        }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <motion.div
          className="absolute inset-2 bg-cyan-400/20 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>
      
      <motion.div
        className="absolute top-3/4 right-1/4 w-8 h-8 rounded-lg backdrop-blur-sm border border-purple-400/30"
        style={{ x: x2, y: y2 }}
        animate={{ 
          scale: [1, 1.5, 1],
          opacity: [0.4, 0.9, 0.4],
          rotate: [0, 180, 360]
        }}
        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
      >
        <motion.div
          className="absolute inset-1 bg-purple-400/20 rounded"
          animate={{ 
            scale: [0.8, 1.2, 0.8] 
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* Additional holographic elements */}
      <motion.div
        className="absolute top-1/2 left-1/6 w-6 h-6 border border-blue-400/40"
        style={{ x: useTransform(x1, [-30, 30], [-15, 15]), y: useTransform(y1, [-30, 30], [-15, 15]) }}
        animate={{
          borderRadius: ["0%", "50%", "0%"],
          rotate: [0, 90, 180, 270, 360],
          borderColor: ["rgba(59, 130, 246, 0.4)", "rgba(6, 182, 212, 0.6)", "rgba(139, 92, 246, 0.5)", "rgba(59, 130, 246, 0.4)"]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

export function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  const services = [
    {
      icon: <Database className="w-8 h-8" />,
      title: "Computer System Validation (CSV)",
      description: "Comprehensive CSV services ensuring accuracy, reliability, and compliance with electronic record standards for pharmaceutical systems.",
      features: ["21 CFR Part 11 Compliance", "GAMP 5 Guidelines", "Risk-Based Validation"]
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Commissioning & Qualification (CQV)",
      description: "Expert CQV services for pharmaceutical facilities from concept to operation with complete lifecycle support.",
      features: ["IQ/OQ/PQ Protocols", "Green & Brown Field Projects", "Risk Assessment"]
    },
    {
      icon: <FileCheck className="w-8 h-8" />,
      title: "Excel Sheet Validation",
      description: "Critical spreadsheet validation ensuring accuracy, reliability, and regulatory compliance for pharmaceutical calculations.",
      features: ["Regulatory Compliance", "Risk Assessment", "Documentation"]
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Pharmaceutical Training",
      description: "Comprehensive training programs covering GMP, regulatory compliance, quality management, and data integrity.",
      features: ["GMP Training", "Data Integrity", "Customized Programs"]
    }
  ];

  return (
    <div className="bg-dark-bg text-dark-primary min-h-screen overflow-hidden">
      {/* Futuristic Scroll Progress Indicator */}
      <FuturisticScrollProgressIndicator />

      {/* Hero Section with Advanced Futuristic Animations */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg">
        {/* Advanced Futuristic Animated Background */}
        <FuturisticAnimatedBackground />
        <HolographicInteractiveElements />
        
        {/* Dynamic gradient overlay with holographic effect */}
        <motion.div 
          className="absolute inset-0 bg-gradient-radial from-cyan-400/5 via-transparent to-purple-500/5"
          animate={{
            background: [
              "radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.05), transparent 70%)",
              "radial-gradient(circle at 60% 40%, rgba(59, 130, 246, 0.08), transparent 70%)",
              "radial-gradient(circle at 40% 60%, rgba(139, 92, 246, 0.06), transparent 70%)",
              "radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.05), transparent 70%)"
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        
        <motion.div 
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          style={{ y, opacity, scale }}
        >
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mb-12"
          >
            {/* Simple static title without animations */}
            <h1 className="text-5xl md:text-7xl font-bold mb-8 text-dark-primary">
              Qualify IT Solutions
            </h1>
            
            {/* Simple static description without animations */}
            <div className="text-xl md:text-2xl text-dark-secondary max-w-4xl mx-auto leading-relaxed">
              <p className="mb-2">
                Your partner in quality, compliance, and innovation.
              </p>
              <p>
                Expert delivery of world-class pharmaceutical facilities.
              </p>
            </div>
          </motion.div>

          {/* Enhanced CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="flex flex-col sm:flex-row gap-6 justify-center mb-20"
          >
            <HolographicButton variant="primary" className="group relative">
              <motion.span 
                className="relative z-10 flex items-center gap-3"
                whileHover={{ x: 5 }}
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Cpu className="w-5 h-5" />
                </motion.div>
                Get Started Today
                <motion.div
                  className="group-hover:translate-x-2 transition-transform duration-300"
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.div>
              </motion.span>
            </HolographicButton>
          </motion.div>
        </motion.div>

        {/* Futuristic corner decorations */}
        <motion.div
          className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-cyan-400/30"
          animate={{
            borderColor: ["rgba(6, 182, 212, 0.3)", "rgba(59, 130, 246, 0.5)", "rgba(139, 92, 246, 0.4)", "rgba(6, 182, 212, 0.3)"]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-cyan-400/30"
          animate={{
            borderColor: ["rgba(6, 182, 212, 0.3)", "rgba(59, 130, 246, 0.5)", "rgba(139, 92, 246, 0.4)", "rgba(6, 182, 212, 0.3)"]
          }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        />
        <motion.div
          className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-cyan-400/30"
          animate={{
            borderColor: ["rgba(6, 182, 212, 0.3)", "rgba(59, 130, 246, 0.5)", "rgba(139, 92, 246, 0.4)", "rgba(6, 182, 212, 0.3)"]
          }}
          transition={{ duration: 4, repeat: Infinity, delay: 2 }}
        />
        <motion.div
          className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-cyan-400/30"
          animate={{
            borderColor: ["rgba(6, 182, 212, 0.3)", "rgba(59, 130, 246, 0.5)", "rgba(139, 92, 246, 0.4)", "rgba(6, 182, 212, 0.3)"]
          }}
          transition={{ duration: 4, repeat: Infinity, delay: 3 }}
        />
      </section>

      {/* Services Section with Enhanced Futuristic Animations */}
      <FuturisticScrollRevealSection className="py-32 bg-dark-bg relative">
        {/* Futuristic background pattern */}
        <motion.div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(6, 182, 212, 0.2) 0%, transparent 50%),
                             radial-gradient(circle at 75% 75%, rgba(139, 92, 246, 0.2) 0%, transparent 50%)`
          }}
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="text-center mb-20"
          >
            <motion.h2 
              className="text-4xl md:text-6xl font-bold text-dark-primary mb-8 relative"
              whileInView={{ 
                textShadow: [
                  "0 0 0px rgba(6, 182, 212, 0)",
                  "0 0 30px rgba(6, 182, 212, 0.4)",
                  "0 0 60px rgba(59, 130, 246, 0.3)",
                  "0 0 30px rgba(139, 92, 246, 0.4)",
                  "0 0 0px rgba(6, 182, 212, 0)"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">Expert Services</span>
              
              {/* Holographic accent */}
              <motion.div
                className="absolute -inset-2 bg-gradient-to-r from-cyan-400/10 via-blue-500/10 to-purple-500/10 rounded-lg blur-xl -z-10"
                animate={{
                  opacity: [0, 1, 0]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </motion.h2>
            
            <motion.p 
              className="text-xl text-dark-secondary max-w-4xl mx-auto"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Comprehensive validation and engineering services for pharmaceutical, biotechnology, and software industries with local support and global expertise.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ 
                  opacity: 0, 
                  y: 100, 
                  rotateX: -20,
                  scale: 0.8
                }}
                whileInView={{ 
                  opacity: 1, 
                  y: 0, 
                  rotateX: 0,
                  scale: 1
                }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  delay: index * 0.3, 
                  duration: 1,
                  type: "spring",
                  stiffness: 80
                }}
                className="dark-card group hover:bg-dark-hover transition-all duration-700 relative overflow-hidden border border-dark-border hover:border-cyan-400/30"
                whileHover={{ 
                  scale: 1.03, 
                  y: -12,
                  boxShadow: "0 30px 60px rgba(6, 182, 212, 0.2)"
                }}
              >
                {/* Holographic overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  layoutId={`service-holo-${index}`}
                />
                
                {/* Scanning line effect */}
                <motion.div
                  className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100"
                  animate={{
                    x: ["-100%", "100%"]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 3
                  }}
                />
                
                <div className="flex items-start space-x-6 relative z-10">
                  <motion.div 
                    className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-500 relative"
                    whileHover={{ 
                      rotate: [0, -10, 10, 0],
                      boxShadow: "0 0 40px rgba(6, 182, 212, 0.6)"
                    }}
                    transition={{ duration: 0.8 }}
                  >
                    {service.icon}
                    
                    {/* Pulsing ring */}
                    <motion.div
                      className="absolute inset-0 border-2 border-cyan-400/50 rounded-xl"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0, 0.5]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>
                  
                  <div className="flex-1">
                    <motion.h3 
                      className="text-xl font-bold text-dark-primary mb-4 group-hover:text-cyan-400 transition-colors duration-500"
                      whileHover={{ x: 8 }}
                    >
                      {service.title}
                    </motion.h3>
                    <motion.p 
                      className="text-dark-secondary mb-6 leading-relaxed"
                      initial={{ opacity: 0.8 }}
                      whileInView={{ opacity: 1 }}
                    >
                      {service.description}
                    </motion.p>
                    <div className="flex flex-wrap gap-3">
                      {service.features.map((feature, idx) => (
                        <motion.span
                          key={idx}
                          className="px-4 py-2 bg-dark-tag text-dark-secondary text-sm rounded-full border border-dark-border group-hover:border-cyan-400/40 transition-all duration-500 relative overflow-hidden"
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.3 + idx * 0.1 }}
                          whileHover={{ 
                            scale: 1.05,
                            backgroundColor: "rgba(6, 182, 212, 0.1)"
                          }}
                        >
                          {feature}
                          
                          {/* Holographic shimmer */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent"
                            initial={{ x: "-100%" }}
                            whileHover={{ x: "100%" }}
                            transition={{ duration: 0.6 }}
                          />
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </FuturisticScrollRevealSection>

      {/* Why Choose Us with Advanced Holographic Effects */}
      <FuturisticScrollRevealSection className="py-32 bg-gradient-to-br from-dark-card to-dark-bg relative overflow-hidden" delay={0.2}>
        {/* Advanced Parallax Background Elements */}
        <motion.div 
          className="absolute top-16 right-16 w-48 h-48 border-2 border-cyan-400/20 rounded-full"
          animate={{ 
            rotate: 360,
            scale: [1, 1.3, 1],
            borderColor: ["rgba(6, 182, 212, 0.2)", "rgba(59, 130, 246, 0.4)", "rgba(139, 92, 246, 0.3)", "rgba(6, 182, 212, 0.2)"]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          {/* Inner rotating rings */}
          <motion.div
            className="absolute inset-8 border border-blue-400/30 rounded-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-16 border border-purple-400/30 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>

        <motion.div 
          className="absolute bottom-24 left-24 w-40 h-40 bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-cyan-400/10 rounded-full backdrop-blur-lg"
          animate={{ 
            y: [-40, 40, -40],
            scale: [1, 1.4, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2 }}
            >
              <motion.h2 
                className="text-4xl md:text-5xl font-bold text-dark-primary mb-8 relative"
                whileInView={{ 
                  textShadow: [
                    "0 0 0px rgba(6, 182, 212, 0)",
                    "0 0 30px rgba(6, 182, 212, 0.4)",
                    "0 0 0px rgba(6, 182, 212, 0)"
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Qualify IT Solutions?</span>
              </motion.h2>
              <motion.p 
                className="text-xl text-dark-secondary mb-12 max-w-4xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                As a startup company in engineering & design, we bring fresh perspectives and innovative solutions to traditional pharmaceutical validation challenges.
              </motion.p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
                {[
                  "Expert CSV & CQV engineers with proven track record",
                  "Local support with global subject matter expertise", 
                  "Cost-effective designs meeting regulatory requirements",
                  "Complete lifecycle support from concept to operation",
                  "Specialized in GXP and Non-GXP systems",
                  "Comprehensive training and documentation services"
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ 
                      opacity: 0, 
                      y: 40, 
                      rotateY: -20,
                      scale: 0.9
                    }}
                    whileInView={{ 
                      opacity: 1, 
                      y: 0, 
                      rotateY: 0,
                      scale: 1
                    }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ 
                      delay: index * 0.15, 
                      duration: 0.8,
                      type: "spring",
                      stiffness: 100
                    }}
                    className="flex items-center space-x-4 dark-card group relative overflow-hidden border border-dark-border hover:border-cyan-400/30 transition-all duration-700"
                    whileHover={{ 
                      scale: 1.05, 
                      y: -8,
                      boxShadow: "0 20px 40px rgba(34, 197, 94, 0.3)"
                    }}
                  >
                    {/* Holographic background */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-dark-positive/5 via-cyan-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                      layoutId={`benefit-holo-${index}`}
                    />
                    
                    <motion.div
                      whileHover={{ 
                        rotate: 360,
                        scale: 1.3,
                        boxShadow: "0 0 30px rgba(34, 197, 94, 0.8)"
                      }}
                      transition={{ duration: 0.8 }}
                      className="relative z-10 flex-shrink-0"
                    >
                      <CheckCircle className="w-8 h-8 text-dark-positive" />
                      
                      {/* Pulsing ring */}
                      <motion.div
                        className="absolute inset-0 border-2 border-dark-positive/50 rounded-full"
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.5, 0, 0.5]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </motion.div>
                    
                    <span className="text-dark-secondary relative z-10 group-hover:text-dark-primary transition-colors duration-500">
                      {benefit}
                    </span>
                    
                    {/* Scanning line */}
                    <motion.div
                      className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-dark-positive to-transparent opacity-0 group-hover:opacity-100"
                      animate={{
                        x: ["-100%", "100%"]
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatDelay: 2
                      }}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </FuturisticScrollRevealSection>

      {/* Call to Action with Ultimate Futuristic Effects */}
      <FuturisticScrollRevealSection className="py-32 bg-gradient-to-r from-dark-cta via-dark-positive to-purple-600 relative overflow-hidden" delay={0.3}>
        {/* Quantum background effects */}
        <motion.div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 20% 80%, rgba(6, 182, 212, 0.2) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.2) 0%, transparent 50%),
              radial-gradient(circle at 40% 40%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)
            `
          }}
          animate={{
            background: [
              `radial-gradient(circle at 20% 80%, rgba(6, 182, 212, 0.2) 0%, transparent 50%),
               radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.2) 0%, transparent 50%),
               radial-gradient(circle at 40% 40%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)`,
              `radial-gradient(circle at 80% 20%, rgba(6, 182, 212, 0.2) 0%, transparent 50%),
               radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.2) 0%, transparent 50%),
               radial-gradient(circle at 60% 60%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)`,
              `radial-gradient(circle at 20% 80%, rgba(6, 182, 212, 0.2) 0%, transparent 50%),
               radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.2) 0%, transparent 50%),
               radial-gradient(circle at 40% 40%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)`
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Neural network pattern */}
        <motion.div 
          className="absolute inset-0 opacity-10"
          animate={{ 
            backgroundPosition: ["0% 0%", "100% 100%"]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='neural' width='20' height='20' patternUnits='userSpaceOnUse'%3E%3Ccircle cx='10' cy='10' r='1' fill='%2306b6d4' opacity='0.5'/%3E%3Cline x1='10' y1='10' x2='20' y2='20' stroke='%2306b6d4' stroke-width='0.5' opacity='0.3'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23neural)'/%3E%3C/svg%3E")`,
            backgroundSize: "100px 100px"
          }}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
          >
            <motion.h2 
              className="text-4xl md:text-6xl font-bold text-white mb-8 relative"
              animate={{ 
                textShadow: [
                  "0 0 0px rgba(255, 255, 255, 0)",
                  "0 0 40px rgba(255, 255, 255, 0.5)",
                  "0 0 80px rgba(6, 182, 212, 0.4)",
                  "0 0 40px rgba(255, 255, 255, 0.5)",
                  "0 0 0px rgba(255, 255, 255, 0)"
                ]
              }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              Ready to Start Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-cyan-300 to-white">Validation Project?</span>
              
              {/* Holographic backdrop */}
              <motion.div
                className="absolute -inset-4 bg-white/5 rounded-2xl blur-3xl -z-10"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </motion.h2>
            
            <motion.p 
              className="text-xl text-white/90 mb-12 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Our team of CSV & CQV engineers is ready to take your project from concept to operation. 
              Contact us today for a free consultation and discover how we can help ensure your pharmaceutical facility meets all regulatory requirements.
            </motion.p>
            
            <div className="flex flex-col sm:flex-row gap-8 justify-center">
              <HolographicButton className="bg-white text-dark-bg hover:bg-gray-100 relative group">
                <motion.span 
                  className="relative z-10 flex items-center gap-3"
                  whileHover={{ x: 5 }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Sparkles className="w-5 h-5" />
                  </motion.div>
                  Start Your Project
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </motion.span>
                
                {/* Prismatic effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-transparent to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"
                  layoutId="project-prism"
                />
              </HolographicButton>
              
              <HolographicButton variant="secondary" className="group">
                <motion.span 
                  className="flex items-center gap-3"
                  whileHover={{ x: 5 }}
                >
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    <Layers className="w-5 h-5" />
                  </motion.div>
                  Learn More
                  <motion.div
                    className="group-hover:rotate-180 transition-transform duration-500"
                  >
                    <Hexagon className="w-5 h-5" />
                  </motion.div>
                </motion.span>
              </HolographicButton>
            </div>
          </motion.div>
        </div>
      </FuturisticScrollRevealSection>
    </div>
  );
}