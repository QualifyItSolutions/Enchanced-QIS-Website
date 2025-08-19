import { motion } from "motion/react";
import { Code, Database, Shield, Zap, CheckCircle, ArrowRight, Monitor, Lock } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { FloatingHexGrid, GxpCardExpand } from "../animations/ServiceAnimations";
import { AnimatedText } from "../animations/ScrollAnimations";
import { LearningLadder } from "../animations/LearningLadder";

export function GxpApplicationsPage() {
  const applications = [
    {
      icon: <Database className="w-8 h-8" />,
      title: "Requirement Gathering",
      description: "We work closely with you to define the functional requirements of your Excel spreadsheets, ensuring they meet all user needs and regulatory expectations."
    },
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "Risk Assessment",
      description: "We conduct a thorough risk assessment to identify potential risks associated with the use of Excel sheets, such as calculation errors, data entry issues, and unauthorized access."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Validation Planning",
      description: "A comprehensive validation plan is developed, detailing the scope, approach, and testing strategies required to validate the Excel sheets."
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: "Testing & Documentation",
      description: "We perform rigorous testing, including Unit Testing, Functional Testing, and User Acceptance Testing (UAT), with detailed documentation maintained throughout the validation process."
    }
  ];

  const features = [
    "Functional Requirements Analysis",
    "Risk-Based Validation Approach", 
    "Comprehensive Testing Strategies",
    "Data Accuracy Verification",
    "Calculation Error Prevention",
    "Detailed Documentation Package",
    "Training and Support Services",
    "Regulatory Compliance Assurance"
  ];

  const developmentProcess = [
    {
      phase: "Requirements Gathering",
      description: "Define functional requirements ensuring regulatory compliance"
    },
    {
      phase: "Risk Assessment",
      description: "Identify and evaluate potential risks in Excel sheet usage"
    },
    {
      phase: "Validation Planning",
      description: "Develop comprehensive validation strategy and testing approach"
    },
    {
      phase: "Testing Execution",
      description: "Perform Unit, Functional, and User Acceptance Testing"
    },
    {
      phase: "Documentation",
      description: "Complete validation documentation with evidence of compliance"
    },
    {
      phase: "Training & Support",
      description: "User training and ongoing compliance maintenance support"
    }
  ];

  return (
    <div className="min-h-screen bg-light-bg relative">
      {/* Learning Ladder Animation */}
      <LearningLadder />
      
      {/* Floating Hexagonal Grid Background */}
      <FloatingHexGrid />
      
      {/* Hero Section */}
      <GxpCardExpand>
        <section className="relative bg-gradient-to-br from-pharma-secondary to-green-700 text-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-pharma-secondary/20 to-transparent" />
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                    <Code className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-white/80 font-semibold">GxP Compliance</span>
                </div>
                
                <AnimatedText 
                  text="Excel Sheet Validation"
                  className="text-4xl md:text-5xl font-bold mb-6"
                />
                
                <motion.p 
                  className="text-xl text-white/90 mb-8 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  Excel Sheet Validation is a crucial process for ensuring the accuracy, reliability, 
                  and compliance of spreadsheet applications, particularly in regulated industries such 
                  as pharmaceuticals, biotechnology, and medical devices.
                </motion.p>

                <motion.div 
                  className="flex flex-col sm:flex-row gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                >
                  <motion.button 
                    className="px-8 py-4 bg-white text-pharma-secondary rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg flex items-center gap-2 group"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Applications
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                  
                  <motion.button 
                    className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-pharma-secondary transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Request Demo
                  </motion.button>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Software Development"
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pharma-secondary/30 to-transparent" />
                </div>
                
                {/* Floating hexagon icons */}
                <motion.div 
                  className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-xl"
                  initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
                  animate={{ opacity: 1, scale: 1, rotate: 360 }}
                  transition={{ delay: 1.2, duration: 1, type: "spring" }}
                >
                  <Code className="w-8 h-8 text-pharma-secondary" />
                </motion.div>
                
                <motion.div 
                  className="absolute -top-6 -right-6 bg-white rounded-xl p-4 shadow-xl"
                  initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
                  animate={{ opacity: 1, scale: 1, rotate: -360 }}
                  transition={{ delay: 1.5, duration: 1, type: "spring" }}
                >
                  <Shield className="w-8 h-8 text-pharma-primary" />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
      </GxpCardExpand>

      {/* Applications Grid with Expanding Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <GxpCardExpand>
            <div className="text-center mb-16">
              <AnimatedText 
                text="Excel Sheet Validation Services"
                className="text-3xl md:text-4xl font-bold text-light-primary mb-6"
              />
              <motion.p 
                className="text-xl text-light-secondary max-w-3xl mx-auto"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                As Excel spreadsheets are often used for critical data calculations, reporting, and decision-making, validating these tools is essential to maintaining data integrity and meeting regulatory requirements.
              </motion.p>
            </div>
          </GxpCardExpand>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {applications.map((app, index) => (
              <GxpCardExpand key={index} delay={index * 0.2}>
                <motion.div
                  className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 border border-light-color hover:border-pharma-secondary/30"
                  whileHover={{ 
                    boxShadow: "0 20px 40px rgba(5, 150, 105, 0.1)"
                  }}
                >
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-pharma-secondary to-green-600 rounded-2xl flex items-center justify-center text-white mb-6"
                    initial={{ scale: 0.5, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.3, type: "spring", stiffness: 200 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {app.icon}
                  </motion.div>
                  
                  <h3 className="text-xl font-bold text-light-primary mb-4 group-hover:text-pharma-secondary transition-colors">
                    {app.title}
                  </h3>
                  
                  <p className="text-light-secondary leading-relaxed">
                    {app.description}
                  </p>
                  
                  <motion.div
                    className="mt-6 flex items-center text-pharma-secondary font-medium group-hover:gap-2 transition-all"
                    whileHover={{ x: 5 }}
                  >
                    Learn More 
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:ml-3 transition-all" />
                  </motion.div>
                </motion.div>
              </GxpCardExpand>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process with Expanding Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-50 to-green-50">
        <div className="max-w-7xl mx-auto">
          <GxpCardExpand>
            <div className="text-center mb-16">
              <AnimatedText 
                text="Validation Process"
                className="text-3xl md:text-4xl font-bold text-light-primary mb-6"
              />
              <motion.p 
                className="text-xl text-light-secondary max-w-3xl mx-auto"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                Our systematic approach ensures Excel sheets function as intended and produce accurate results while meeting regulatory requirements
              </motion.p>
            </div>
          </GxpCardExpand>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {developmentProcess.map((step, index) => (
              <GxpCardExpand key={index} delay={index * 0.2}>
                <motion.div
                  className="bg-white rounded-2xl p-6 shadow-lg border border-light-color hover:border-pharma-secondary/30 transition-all duration-300"
                  whileHover={{ rotateY: 5 }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <motion.div 
                    className="w-12 h-12 bg-gradient-to-br from-pharma-secondary to-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4 mx-auto"
                    animate={{ 
                      boxShadow: [
                        "0 0 0 0 rgba(5, 150, 105, 0.7)",
                        "0 0 0 10px rgba(5, 150, 105, 0)"
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  >
                    {index + 1}
                  </motion.div>
                  
                  <h3 className="text-lg font-bold text-light-primary mb-3 text-center">
                    {step.phase}
                  </h3>
                  
                  <p className="text-light-secondary text-center text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
                
                {/* Connecting line for larger screens */}
                {index < developmentProcess.length - 1 && (
                  <motion.div 
                    className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-pharma-secondary/30"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.5, duration: 0.5 }}
                  />
                )}
              </GxpCardExpand>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <GxpCardExpand>
            <div className="text-center mb-16">
              <AnimatedText 
                text="Key Features & Capabilities"
                className="text-3xl md:text-4xl font-bold text-light-primary mb-6"
              />
              <motion.p 
                className="text-xl text-light-secondary"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                Essential features ensuring complete regulatory compliance and operational excellence
              </motion.p>
            </div>
          </GxpCardExpand>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <GxpCardExpand key={index} delay={index * 0.1}>
                <motion.div
                  className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-light-color hover:border-pharma-secondary/30 group"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div 
                    className="w-3 h-3 bg-pharma-secondary rounded-full group-hover:scale-125 transition-transform"
                    animate={{ 
                      boxShadow: [
                        "0 0 0 0 rgba(5, 150, 105, 0.7)",
                        "0 0 0 6px rgba(5, 150, 105, 0)"
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.15 }}
                  />
                  <span className="text-light-primary font-medium group-hover:text-pharma-secondary transition-colors">
                    {feature}
                  </span>
                </motion.div>
              </GxpCardExpand>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <GxpCardExpand>
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-pharma-secondary to-green-700 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <AnimatedText 
                text="Ready to Validate Your Excel Sheets?"
                className="text-3xl md:text-4xl font-bold mb-6"
              />
              
              <motion.p 
                className="text-xl text-white/90 mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Ensure your Excel spreadsheets meet regulatory requirements with our comprehensive validation services and expert guidance
              </motion.p>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <motion.button 
                  className="px-8 py-4 bg-white text-pharma-secondary rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Validation Project
                </motion.button>
                
                <motion.button 
                  className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-pharma-secondary transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Schedule Demo
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </GxpCardExpand>
    </div>
  );
}