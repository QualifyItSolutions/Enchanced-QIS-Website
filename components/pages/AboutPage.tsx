import { Building, Users, Award, Shield, Target, Globe, ArrowRight, CheckCircle, Lightbulb, Heart, Star } from "lucide-react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { AnimatedText } from "../animations/ScrollAnimations";

// Enhanced Scroll Progress Indicator for About Page
function ScrollProgressIndicator() {
  const { scrollYProgress } = useScroll();
  
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-pharma-primary via-pharma-secondary to-blue-600 origin-left z-50"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

// Parallax Background Elements
function ParallaxElements() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, -200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, 100]);
  const rotate = useTransform(scrollY, [0, 1000], [0, 180]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div 
        className="absolute top-20 right-20 w-32 h-32 border-2 border-pharma-primary/20 rounded-full"
        style={{ y: y1, rotate }}
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div 
        className="absolute bottom-40 left-10 w-24 h-24 bg-gradient-to-br from-pharma-secondary/20 to-green-500/20 rounded-lg rotate-45"
        style={{ y: y2 }}
        animate={{ 
          rotate: [45, 225, 405],
          scale: [1, 1.3, 1]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      <motion.div 
        className="absolute top-1/2 left-1/3 w-16 h-16 border border-blue-400/30 rounded-full"
        animate={{ 
          y: [-20, 20, -20],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

// Floating Card Component with Enhanced Animations
function FloatingCard({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      initial={{ opacity: 0, y: 60, rotateX: -15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : undefined}
      transition={{ 
        delay, 
        duration: 0.8,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        y: -8,
        scale: 1.02,
        rotateX: 5,
        boxShadow: "0 20px 40px rgba(30, 64, 175, 0.1)"
      }}
    >
      {children}
    </motion.div>
  );
}

// Staggered Animation Container
function StaggerContainer({ children, className = "", delayIncrement = 0.1 }) {
  return (
    <div className={className}>
      {Array.isArray(children) 
        ? children.map((child, index) => 
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * delayIncrement, duration: 0.6 }}
            >
              {child}
            </motion.div>
          )
        : children
      }
    </div>
  );
}

export function AboutPage() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const values = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Quality Excellence",
      description: "Committed to delivering world-class pharmaceutical facilities that meet the highest quality standards and regulatory requirements."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Regulatory Compliance", 
      description: "Ensuring complete compliance with GXP regulations, FDA guidelines, and global pharmaceutical industry standards."
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation",
      description: "Bringing fresh perspectives and innovative solutions to traditional pharmaceutical validation challenges."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Client Satisfaction",
      description: "Dedicated to providing top-notch services with a commitment to making every client experience smooth and stress-free."
    }
  ];

  const expertise = [
    "Computer System Validation (CSV)",
    "Commissioning & Qualification (CQV)", 
    "Excel Sheet Validation",
    "Pharmaceutical Training Programs",
    "GAMP 5 Guidelines Implementation",
    "21 CFR Part 11 Compliance",
    "Risk-Based Validation Strategies",
    "Data Integrity Solutions"
  ];

  const industries = [
    {
      name: "Pharmaceutical",
      description: "Manufacturing facilities, quality control systems, and regulatory compliance solutions",
      icon: "🏭"
    },
    {
      name: "Biotechnology", 
      description: "Biotech facilities, research systems, and specialized equipment validation",
      icon: "🧬"
    },
    {
      name: "Infrastructure",
      description: "Facility design, utilities validation, and infrastructure commissioning",
      icon: "🏗️"
    },
    {
      name: "Software",
      description: "Application validation, system integration, and software compliance",
      icon: "💻"
    }
  ];

  const clients = [
    {
      id: "client-0",
      name: "Virchow Biotech Pvt Ltd",
      locations: ["Unit-1, Unit-2, Unit-4 (Gagillapur)", "Unit-5 (Sulthanpur)"]
    },
    {
      id: "client-1", 
      name: "GCBC Vaccines PVT LTD",
      locations: ["Medchal", "MuppireddyPalli"]
    },
    {
      id: "client-2",
      name: "Inter Chieme werken \"De Adellar\" B.V.",
      locations: ["Netherlands"]
    },
    {
      id: "client-3",
      name: "Bharat Bio Tech",
      locations: ["Turkapally"]
    },
    {
      id: "client-4",
      name: "SVVS Cal Labs PVT LTD",
      locations: ["Pragathi Nagar"]
    }
  ];

  return (
    <div className="min-h-screen bg-light-bg relative overflow-hidden">
      {/* Scroll Progress Indicator */}
      <ScrollProgressIndicator />

      {/* Hero Section with Enhanced Parallax */}
      <section className="py-20 bg-gradient-to-br from-pharma-primary to-blue-800 text-white relative overflow-hidden">
        <ParallaxElements />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div 
                className="flex items-center mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <motion.div 
                  className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <Building className="w-6 h-6 text-white" />
                </motion.div>
                <span className="text-white/80 font-semibold">About Qualify IT Solutions</span>
              </motion.div>
              
              <AnimatedText 
                text="Engineering Excellence in Pharmaceutical Validation"
                className="text-4xl md:text-5xl font-bold mb-6"
              />
              
              <motion.p 
                className="text-xl text-white/90 mb-8 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Qualify IT Solutions is a startup company in engineering & design, specializing in 
                CSV & CQV projects across pharmaceutical, biotechnology, infrastructure, and software industries. 
                We deliver expert solutions with local support and global subject matter expertise.
              </motion.p>

              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <motion.button 
                  className="px-8 py-4 bg-white text-pharma-primary rounded-xl font-semibold hover:bg-gray-100 transition-colors"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More About Our Services
                </motion.button>
                <motion.button 
                  className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-pharma-primary transition-colors"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Contact Our Team
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Enhanced animated elements replacing statistics */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <motion.div className="relative z-10">
                {/* Animated geometric shapes */}
                <motion.div 
                  className="bg-white/20 backdrop-blur-sm rounded-xl p-8 text-center mb-6"
                  animate={{ 
                    y: [0, -10, 0],
                    rotate: [0, 2, -2, 0],
                    scale: [1, 1.02, 1]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <motion.div 
                    className="text-4xl mb-4"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  >
                    🏭
                  </motion.div>
                  <div className="text-2xl font-bold text-white mb-2">World-Class</div>
                  <div className="text-sm text-white/80">Pharmaceutical Facilities</div>
                </motion.div>
                
                <motion.div 
                  className="bg-white/20 backdrop-blur-sm rounded-xl p-8 text-center mb-6"
                  animate={{ 
                    y: [0, 10, 0],
                    rotate: [0, -2, 2, 0],
                    scale: [1, 1.02, 1]
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                  <motion.div 
                    className="text-4xl mb-4"
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 180, 360]
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    ⚡
                  </motion.div>
                  <div className="text-2xl font-bold text-white mb-2">Expert</div>
                  <div className="text-sm text-white/80">CSV & CQV Engineers</div>
                </motion.div>

                <motion.div 
                  className="bg-white/20 backdrop-blur-sm rounded-xl p-8 text-center"
                  animate={{ 
                    y: [0, -5, 5, 0],
                    rotate: [0, 1, -1, 0],
                    scale: [1, 1.02, 1]
                  }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                >
                  <motion.div 
                    className="text-4xl mb-4"
                    animate={{ 
                      y: [0, -10, 0],
                      opacity: [0.7, 1, 0.7]
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    🌟
                  </motion.div>
                  <div className="text-2xl font-bold text-white mb-2">Innovative</div>
                  <div className="text-sm text-white/80">Solutions & Support</div>
                </motion.div>
              </motion.div>

              {/* Background decorative elements */}
              <motion.div 
                className="absolute -top-4 -right-4 w-20 h-20 bg-white/10 rounded-full blur-lg"
                animate={{ 
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 0.7, 0.3]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div 
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-yellow-400/20 rounded-full blur-lg"
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.4, 0.8, 0.4]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision with Enhanced Animations */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <AnimatedText 
              text="Our Mission & Vision"
              className="text-3xl md:text-4xl font-bold text-light-primary mb-6"
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <FloatingCard delay={0} className="light-card">
              <motion.div
                className="w-16 h-16 bg-gradient-to-br from-pharma-primary to-blue-600 rounded-2xl flex items-center justify-center text-white mb-6"
                whileHover={{ 
                  rotate: [0, -10, 10, 0],
                  scale: 1.1,
                  boxShadow: "0 10px 25px rgba(30, 64, 175, 0.3)"
                }}
                transition={{ duration: 0.6 }}
              >
                <Target className="w-8 h-8" />
              </motion.div>
              <h3 className="text-2xl font-bold text-light-primary mb-4">Our Mission</h3>
              <p className="text-light-secondary leading-relaxed">
                To provide expert delivery of world-class pharmaceutical facilities through comprehensive 
                CSV & CQV services. We are committed to delivering cost-effective designs that meet all 
                regulatory requirements while ensuring the highest standards of quality and compliance.
              </p>
            </FloatingCard>

            <FloatingCard delay={0.2} className="light-card">
              <motion.div
                className="w-16 h-16 bg-gradient-to-br from-pharma-secondary to-green-600 rounded-2xl flex items-center justify-center text-white mb-6"
                whileHover={{ 
                  rotate: [0, 10, -10, 0],
                  scale: 1.1,
                  boxShadow: "0 10px 25px rgba(5, 150, 105, 0.3)"
                }}
                transition={{ duration: 0.6 }}
              >
                <Globe className="w-8 h-8" />
              </motion.div>
              <h3 className="text-2xl font-bold text-light-primary mb-4">Our Vision</h3>
              <p className="text-light-secondary leading-relaxed">
                To be the trusted partner for pharmaceutical companies worldwide, providing local support 
                with global subject matter expertise. We strive to make every customer experience smooth 
                and stress-free while maintaining the highest levels of professional excellence.
              </p>
            </FloatingCard>
          </div>
        </div>
      </section>

      {/* Core Values with Enhanced Staggered Animations */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-50 to-blue-50 relative overflow-hidden">
        {/* Background Pattern */}
        <motion.div 
          className="absolute inset-0 opacity-5"
          animate={{ 
            backgroundPosition: ["0% 0%", "100% 100%"]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000' fill-opacity='0.1'%3E%3Cpath d='M20 20c0 11.046-8.954 20-20 20v-20h20zM0 0c11.046 0 20 8.954 20 20H0V0z'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "40px 40px"
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <AnimatedText 
              text="Our Core Values"
              className="text-3xl md:text-4xl font-bold text-light-primary mb-6"
            />
            <motion.p 
              className="text-xl text-light-secondary max-w-3xl mx-auto"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              The principles that guide our work and define our commitment to excellence
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  delay: index * 0.15, 
                  duration: 0.8,
                  type: "spring",
                  stiffness: 100
                }}
                className="text-center group"
                whileHover={{ y: -10 }}
              >
                <motion.div 
                  className="w-20 h-20 bg-gradient-to-br from-pharma-primary to-pharma-secondary rounded-2xl flex items-center justify-center text-white mb-6 mx-auto group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ 
                    rotate: 360,
                    boxShadow: "0 15px 35px rgba(30, 64, 175, 0.3)"
                  }}
                  transition={{ duration: 0.6 }}
                >
                  {value.icon}
                </motion.div>
                <motion.h3 
                  className="text-xl font-bold text-light-primary mb-4"
                  whileHover={{ scale: 1.05 }}
                >
                  {value.title}
                </motion.h3>
                <motion.p 
                  className="text-light-secondary leading-relaxed"
                  initial={{ opacity: 0.8 }}
                  whileInView={{ opacity: 1 }}
                >
                  {value.description}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve with Card Flip Animations */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <AnimatedText 
              text="Industries We Serve"
              className="text-3xl md:text-4xl font-bold text-light-primary mb-6"
            />
            <motion.p 
              className="text-xl text-light-secondary max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Successfully executing projects across diverse industry sectors with specialized expertise
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  delay: index * 0.15, 
                  duration: 0.8,
                  type: "spring",
                  stiffness: 100
                }}
                className="light-card text-center hover:shadow-xl transition-all duration-300"
                whileHover={{ 
                  y: -8, 
                  scale: 1.05,
                  rotateY: 5,
                  boxShadow: "0 20px 40px rgba(30, 64, 175, 0.15)"
                }}
              >
                <motion.div 
                  className="text-4xl mb-4"
                  whileHover={{ 
                    scale: 1.3,
                    rotate: [0, -10, 10, 0]
                  }}
                  transition={{ duration: 0.6 }}
                >
                  {industry.icon}
                </motion.div>
                <motion.h3 
                  className="text-xl font-bold text-light-primary mb-3"
                  whileHover={{ color: "#1E40AF" }}
                >
                  {industry.name}
                </motion.h3>
                <p className="text-light-secondary text-sm leading-relaxed">{industry.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Areas with Wave Animation */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-pharma-primary to-blue-800 text-white relative overflow-hidden">
        {/* Animated Wave Background */}
        <motion.div 
          className="absolute inset-0 opacity-10"
          animate={{ 
            backgroundPosition: ["0% 0%", "400% 400%"]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='white' fill-opacity='0.1'%3E%3Cpath d='M0 40s5-10 10-10 10 10 20 10 10-10 20-10v20H0v-10z'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "200px 40px"
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <AnimatedText 
              text="Our Expertise"
              className="text-3xl md:text-4xl font-bold mb-6"
            />
            <motion.p 
              className="text-xl text-blue-100 max-w-3xl mx-auto"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Comprehensive validation and engineering capabilities across all pharmaceutical domains
            </motion.p>
          </motion.div>

          <StaggerContainer 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            delayIncrement={0.1}
          >
            {expertise.map((skill, index) => (
              <motion.div
                key={index}
                className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all duration-300"
                whileHover={{ 
                  scale: 1.05, 
                  x: 10,
                  boxShadow: "0 10px 25px rgba(255, 255, 255, 0.1)"
                }}
              >
                <motion.div
                  whileHover={{ 
                    rotate: 360,
                    scale: 1.2
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                </motion.div>
                <span className="text-white font-medium">{skill}</span>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Clients Section with Advanced Card Animations */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <AnimatedText 
              text="Our Clients"
              className="text-3xl md:text-4xl font-bold text-light-primary mb-6"
            />
            <motion.p 
              className="text-xl text-light-secondary max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Trusted by leading pharmaceutical companies to deliver exceptional validation and compliance solutions
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {clients.map((client, index) => (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, y: 40, rotateX: -30 }}
                animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : undefined}
                transition={{ 
                  delay: index * 0.15, 
                  duration: 0.8,
                  type: "spring",
                  stiffness: 100
                }}
                className="light-card hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
                whileHover={{ 
                  scale: 1.03, 
                  y: -6,
                  rotateY: 5,
                  boxShadow: "0 25px 50px rgba(30, 64, 175, 0.15)"
                }}
              >
                {/* Hover background effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-pharma-primary/5 to-pharma-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  layoutId={`client-bg-${index}`}
                />

                <div className="text-center relative z-10">
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-light-cta to-light-positive rounded-lg mb-4 mx-auto flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    whileHover={{ 
                      rotate: [0, -5, 5, 0],
                      boxShadow: "0 10px 25px rgba(30, 64, 175, 0.3)"
                    }}
                  >
                    <span className="text-white font-bold text-lg">{client.name.charAt(0)}</span>
                  </motion.div>
                  <motion.h3 
                    className="font-bold text-light-primary mb-2 text-sm leading-tight group-hover:text-light-cta transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    {client.name}
                  </motion.h3>
                  <div className="space-y-1">
                    {client.locations.map((location, idx) => (
                      <motion.p 
                        key={idx} 
                        className="text-xs text-light-secondary"
                        initial={{ opacity: 0.7 }}
                        whileInView={{ opacity: 1 }}
                      >
                        {location}
                      </motion.p>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 1, duration: 0.6 }}
            className="text-center mt-12"
          >
            <motion.p 
              className="text-light-secondary mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              We offer complete lifecycle support on our client projects from solution through to supply, 
              implementation, training, technical support, migration and upgrade services.
            </motion.p>
            <motion.button 
              className="light-button-primary inline-flex items-center gap-2"
              whileHover={{ 
                scale: 1.05, 
                y: -2,
                boxShadow: "0 10px 25px rgba(30, 64, 175, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.span whileHover={{ x: 5 }}>Work With Us</motion.span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}