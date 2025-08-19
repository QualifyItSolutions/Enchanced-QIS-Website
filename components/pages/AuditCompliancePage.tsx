import { Shield, CheckCircle, AlertTriangle, FileCheck, Users, Clock, Target, ArrowRight, X, Zap, Award, Radar } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { motion, useInView, useAnimation, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { AnimatedText } from "../animations/ScrollAnimations";
import { LearningLadder } from "../animations/LearningLadder";

const complianceChecklist = [
  { item: "21 CFR Part 11 Electronic Records", status: "compliant" },
  { item: "Data Integrity (ALCOA+)", status: "compliant" },
  { item: "Computer System Validation", status: "compliant" },
  { item: "Audit Trail Management", status: "compliant" },
  { item: "Change Control Procedures", status: "compliant" },
  { item: "Risk Assessment Protocols", status: "compliant" },
  { item: "Deviation Management", status: "compliant" },
  { item: "Training & Documentation", status: "compliant" }
];

const auditServices = [
  {
    title: "Pre-Audit Assessments",
    description: "Comprehensive readiness evaluation before regulatory inspections",
    icon: FileCheck
  },
  {
    title: "Gap Analysis & Remediation", 
    description: "Identify compliance gaps and implement corrective action plans",
    icon: Target
  },
  {
    title: "Mock Audit Simulations",
    description: "Practice sessions to prepare your team for actual regulatory audits",
    icon: Users
  },
  {
    title: "Continuous Compliance Monitoring",
    description: "Ongoing surveillance to maintain regulatory standards",
    icon: Clock
  },
  {
    title: "Regulatory Intelligence",
    description: "Stay informed about evolving regulatory requirements and guidance",
    icon: Zap
  },
  {
    title: "Audit Response Support",
    description: "Expert assistance during and after regulatory inspections",
    icon: Award
  }
];

const comparisonData = {
  compliant: {
    title: "Compliant Organization",
    color: "green",
    features: [
      "Proactive compliance monitoring",
      "Well-documented procedures",
      "Regular internal audits",
      "Trained compliance team",
      "Risk-based approach",
      "Continuous improvement culture"
    ],
    outcomes: [
      "Successful regulatory inspections",
      "Reduced compliance risks",
      "Faster product approvals", 
      "Enhanced reputation",
      "Lower operational costs"
    ]
  },
  nonCompliant: {
    title: "Non-Compliant Organization",
    color: "red",
    features: [
      "Reactive approach to compliance",
      "Inadequate documentation",
      "Infrequent compliance reviews",
      "Limited compliance expertise",
      "Fragmented processes",
      "Resistance to change"
    ],
    outcomes: [
      "Regulatory enforcement actions",
      "Product recalls or delays",
      "Warning letters or fines",
      "Damaged reputation",
      "Increased operational costs"
    ]
  }
};

// Floating Compliance Icon Component
function FloatingComplianceIcon({ icon: Icon, delay = 0, className = "" }: { 
  icon: React.ElementType; 
  delay?: number; 
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className={`absolute ${className}`}
      initial={{ 
        opacity: 0, 
        y: 50, 
        scale: 0.5,
        rotate: -180
      }}
      animate={isInView ? { 
        opacity: 0.8, 
        y: 0, 
        scale: 1,
        rotate: 0
      } : undefined}
      transition={{ 
        duration: 1.2, 
        delay,
        ease: "easeOut",
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.2, 
        rotate: 360,
        opacity: 1,
        transition: { duration: 0.3 }
      }}
    >
      <div className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-orange-500/20 backdrop-blur-sm border border-red-300/30 rounded-xl flex items-center justify-center">
        <Icon className="w-6 h-6 text-red-600" />
      </div>
    </motion.div>
  );
}



// Sequential Checklist Component
function SequentialChecklist({ items, delay = 0 }: { 
  items: Array<{item: string; status: string}>; 
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div ref={ref} className="space-y-2">
      {items.map((item, index) => (
        <motion.div
          key={index}
          className="flex items-center space-x-3 p-2 rounded-lg hover:bg-green-50 transition-colors group"
          initial={{ opacity: 0, x: -30, scale: 0.9 }}
          animate={isInView ? { opacity: 1, x: 0, scale: 1 } : undefined}
          transition={{ 
            duration: 0.6, 
            delay: delay + index * 0.15,
            ease: "easeOut"
          }}
          whileHover={{ scale: 1.02, x: 5 }}
        >
          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={isInView ? { scale: 1, rotate: 0 } : undefined}
            transition={{ 
              duration: 0.4, 
              delay: delay + index * 0.15 + 0.3,
              type: "spring",
              stiffness: 200
            }}
          >
            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
          </motion.div>
          <span className="text-light-primary text-sm font-medium group-hover:text-green-600 transition-colors">
            {item.item}
          </span>
          <motion.div 
            className="ml-auto"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : undefined}
            transition={{ delay: delay + index * 0.15 + 0.5 }}
          >
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-semibold">
              ✓ Ready
            </span>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}

export function AuditCompliancePage() {
  return (
    <div className="bg-light-bg min-h-screen relative overflow-hidden">
      {/* Learning Ladder Animation */}
      <LearningLadder />
      
      {/* Floating Compliance Icons */}
      <FloatingComplianceIcon icon={Shield} delay={0.5} className="top-20 left-10" />
      <FloatingComplianceIcon icon={FileCheck} delay={1} className="top-40 right-20" />
      <FloatingComplianceIcon icon={AlertTriangle} delay={1.5} className="top-60 left-1/4" />
      <FloatingComplianceIcon icon={Target} delay={2} className="bottom-40 right-10" />
      <FloatingComplianceIcon icon={Users} delay={2.5} className="bottom-60 left-20" />
      <FloatingComplianceIcon icon={Award} delay={3} className="top-80 right-1/3" />

      {/* Hero Section with Background */}
      <section className="py-16 lg:py-20 pt-20 relative z-10 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1636973879067-9404573bdc78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjZXV0aWNhbCUyMGF1ZGl0JTIwY29tcGxpYW5jZSUyMG9mZmljZXxlbnwxfHx8fDE3NTU1NDU5ODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Professional pharmaceutical compliance office environment"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-white/85" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center min-h-[420px]">
            {/* Left: Text + Compliance Checklist */}
            <div className="space-y-6">
              <motion.div 
                className="flex items-center space-x-3"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-red-600 font-semibold">Regulatory Excellence</span>
                  <span className="text-light-secondary text-sm">Audit & Compliance</span>
                </div>
              </motion.div>
              
              <div className="space-y-4">
                <AnimatedText 
                  text="Pharma Audit & Compliance"
                  className="text-4xl lg:text-5xl font-bold text-light-primary leading-tight"
                />
                
                <motion.p 
                  className="text-lg text-light-secondary leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 }}
                >
                  Ensure regulatory readiness with comprehensive audit preparation, 
                  compliance monitoring, and risk management services designed 
                  for pharmaceutical excellence.
                </motion.p>
              </div>
              
              {/* Compliance Checklist with Sequential Animation */}
              <motion.div 
                className="bg-white rounded-2xl p-6 light-shadow-lg border border-light-border relative"
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 2, duration: 0.8 }}
                whileHover={{ 
                  boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                  scale: 1.02
                }}
              >
                <h3 className="font-bold text-light-primary mb-4 flex items-center space-x-2">
                  <motion.div
                    animate={{ 
                      rotate: [0, 360],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      repeatType: "reverse",
                      delay: 3
                    }}
                  >
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </motion.div>
                  <span>Compliance Readiness Assessment</span>
                </h3>
                
                <SequentialChecklist items={complianceChecklist} delay={2.5} />
              </motion.div>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 4 }}
              >
                <motion.button 
                  className="light-button-primary px-8 py-4 text-lg flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Schedule Audit Assessment
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
                <motion.button 
                  className="light-button-secondary px-8 py-4 text-lg border-red-600 text-red-600 hover:bg-red-50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Download Compliance Guide
                </motion.button>
              </motion.div>
            </div>
            
            {/* Right: Key Metrics */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.5 }}
            >
              <div className="grid grid-cols-2 gap-4">
                <motion.div 
                  className="bg-white p-6 rounded-2xl light-shadow-lg border border-light-border text-center"
                  initial={{ opacity: 0, scale: 0.5, rotate: -5 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 2, duration: 0.8, type: "spring" }}
                  whileHover={{ 
                    scale: 1.05, 
                    rotate: 2,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.15)"
                  }}
                >
                  <div className="text-3xl font-bold text-green-600">100%</div>
                  <div className="text-sm text-light-secondary">Audit Success Rate</div>
                </motion.div>
                
                <motion.div 
                  className="bg-white p-6 rounded-2xl light-shadow-lg border border-light-border text-center"
                  initial={{ opacity: 0, scale: 0.5, rotate: 5 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 2.3, duration: 0.8, type: "spring" }}
                  whileHover={{ 
                    scale: 1.05, 
                    rotate: -2,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.15)"
                  }}
                >
                  <div className="text-3xl font-bold text-red-600">24/7</div>
                  <div className="text-sm text-light-secondary">Emergency Support</div>
                </motion.div>
                
                <motion.div 
                  className="bg-white p-6 rounded-2xl light-shadow-lg border border-light-border text-center"
                  initial={{ opacity: 0, scale: 0.5, rotate: 3 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 2.6, duration: 0.8, type: "spring" }}
                  whileHover={{ 
                    scale: 1.05, 
                    rotate: 1,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.15)"
                  }}
                >
                  <div className="text-3xl font-bold text-blue-600">500+</div>
                  <div className="text-sm text-light-secondary">Audits Completed</div>
                </motion.div>
                
                <motion.div 
                  className="bg-white p-6 rounded-2xl light-shadow-lg border border-light-border text-center"
                  initial={{ opacity: 0, scale: 0.5, rotate: -3 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 2.9, duration: 0.8, type: "spring" }}
                  whileHover={{ 
                    scale: 1.05, 
                    rotate: -1,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.15)"
                  }}
                >
                  <div className="text-3xl font-bold text-purple-600">15+</div>
                  <div className="text-sm text-light-secondary">Years Experience</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>



      {/* Checklist-Style Overview with Floating Icons */}
      <section className="py-20 bg-gray-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center space-y-6 mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <AnimatedText 
              text="Comprehensive Audit & Compliance Services"
              className="text-4xl font-bold text-light-primary"
            />
            <motion.p 
              className="text-xl text-light-secondary max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
            >
              Our systematic approach ensures your organization maintains the highest 
              standards of pharmaceutical compliance and regulatory readiness.
            </motion.p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {auditServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div 
                  key={index} 
                  className="bg-white rounded-2xl p-8 light-shadow-lg border border-light-border hover:light-shadow-xl transition-all duration-300 group relative overflow-hidden"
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
                    rotateX: 5,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                  }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <motion.div 
                        className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                        whileHover={{ 
                          rotate: 360,
                          scale: 1.2
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </motion.div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-bold text-light-primary group-hover:text-red-600 transition-colors">
                          {service.title}
                        </h3>
                        <motion.div
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.2 + 0.5, type: "spring" }}
                        >
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 ml-2" />
                        </motion.div>
                      </div>
                      <p className="text-light-secondary leading-relaxed text-sm">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Floating background effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-red-50/0 to-orange-50/0 group-hover:from-red-50/50 group-hover:to-orange-50/30 transition-all duration-500 rounded-2xl"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rest of the component remains the same but with enhanced hover effects */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center space-y-6 mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <AnimatedText 
              text="The Compliance Advantage"
              className="text-4xl font-bold text-light-primary"
            />
            <motion.p 
              className="text-xl text-light-secondary max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
            >
              See the dramatic difference between compliant and non-compliant organizations 
              in operational efficiency, regulatory outcomes, and business success.
            </motion.p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Compliant Side */}
            <motion.div 
              className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-3xl p-8 border border-green-200"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(34, 197, 94, 0.2)" }}
            >
              <div className="text-center mb-8">
                <motion.div 
                  className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <CheckCircle className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-green-800">{comparisonData.compliant.title}</h3>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-green-800 mb-3">Key Characteristics:</h4>
                  <ul className="space-y-2">
                    {comparisonData.compliant.features.map((feature, index) => (
                      <motion.li 
                        key={index} 
                        className="flex items-center space-x-2"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span className="text-green-700 text-sm">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold text-green-800 mb-3">Business Outcomes:</h4>
                  <ul className="space-y-2">
                    {comparisonData.compliant.outcomes.map((outcome, index) => (
                      <motion.li 
                        key={index} 
                        className="flex items-center space-x-2"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + 0.5 }}
                      >
                        <motion.div 
                          className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0"
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                        />
                        <span className="text-green-700 text-sm font-medium">{outcome}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
            
            {/* Non-Compliant Side */}
            <motion.div 
              className="bg-gradient-to-br from-red-50 to-orange-100 rounded-3xl p-8 border border-red-200"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(239, 68, 68, 0.2)" }}
            >
              <div className="text-center mb-8">
                <motion.div 
                  className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <AlertTriangle className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-red-800">{comparisonData.nonCompliant.title}</h3>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-red-800 mb-3">Risk Factors:</h4>
                  <ul className="space-y-2">
                    {comparisonData.nonCompliant.features.map((feature, index) => (
                      <motion.li 
                        key={index} 
                        className="flex items-center space-x-2"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <X className="w-4 h-4 text-red-600 flex-shrink-0" />
                        <span className="text-red-700 text-sm">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold text-red-800 mb-3">Negative Consequences:</h4>
                  <ul className="space-y-2">
                    {comparisonData.nonCompliant.outcomes.map((outcome, index) => (
                      <motion.li 
                        key={index} 
                        className="flex items-center space-x-2"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + 0.5 }}
                      >
                        <motion.div 
                          className="w-2 h-2 bg-red-600 rounded-full flex-shrink-0"
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                        />
                        <span className="text-red-700 text-sm font-medium">{outcome}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Center arrow with enhanced animation */}
          <motion.div 
            className="flex justify-center mt-8"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.5 }}
          >
            <motion.div 
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold cursor-pointer"
              whileHover={{ 
                scale: 1.1, 
                boxShadow: "0 10px 30px rgba(37, 99, 235, 0.3)",
                backgroundColor: "#1d4ed8"
              }}
              animate={{ 
                x: [0, 10, 0],
              }}
              transition={{ 
                x: { duration: 2, repeat: Infinity },
                backgroundColor: { duration: 0.3 }
              }}
            >
              Choose Compliance Excellence →
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Dark Footer Banner CTA */}
      <section className="bg-gradient-to-r from-gray-900 to-slate-800 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center text-white space-y-8"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-4">
              <AnimatedText 
                text="Don't Wait for an Inspection"
                className="text-4xl lg:text-5xl font-bold text-white"
              />
              <motion.p 
                className="text-xl text-gray-300 max-w-3xl mx-auto"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.5 }}
              >
                Proactive compliance is always more cost-effective than reactive remediation. 
                Start your audit readiness assessment today and ensure regulatory success.
              </motion.p>
            </div>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 2 }}
            >
              <motion.button 
                className="bg-red-600 hover:bg-red-700 text-white font-semibold px-12 py-4 rounded-xl transition-colors text-lg inline-flex items-center gap-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Shield className="w-5 h-5" />
                Start Compliance Assessment
              </motion.button>
              <motion.button 
                className="border-2 border-white text-white font-semibold px-12 py-4 rounded-xl hover:bg-white hover:text-gray-900 transition-colors text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule Consultation
              </motion.button>
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-12 border-t border-gray-700"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 2.5 }}
            >
              <div className="text-center">
                <motion.div 
                  className="text-2xl font-bold text-red-400"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                >
                  500+
                </motion.div>
                <div className="text-gray-400 text-sm">Audits Supported</div>
              </div>
              <div className="text-center">
                <motion.div 
                  className="text-2xl font-bold text-green-400"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  100%
                </motion.div>
                <div className="text-gray-400 text-sm">Success Rate</div>
              </div>
              <div className="text-center">
                <motion.div 
                  className="text-2xl font-bold text-blue-400"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  24/7
                </motion.div>
                <div className="text-gray-400 text-sm">Emergency Support</div>
              </div>
              <div className="text-center">
                <motion.div 
                  className="text-2xl font-bold text-purple-400"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                >
                  25+
                </motion.div>
                <div className="text-gray-400 text-sm">Years Experience</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}