import { BookOpen, Users, Award, CheckCircle, Clock, Target, Globe, Monitor, FileText, Lightbulb, Shield, TrendingUp } from "lucide-react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { LearningLadder } from "../animations/LearningLadder";
import { ImageWithFallback } from "../figma/ImageWithFallback";

// Enhanced Background with Training Images
function TrainingBackgroundElements() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, -100]);
  const y2 = useTransform(scrollY, [0, 1000], [0, 150]);
  const y3 = useTransform(scrollY, [0, 1000], [0, -200]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Training Classroom Background */}
      <motion.div 
        className="absolute top-0 right-0 w-1/2 h-96 opacity-5"
        style={{ y: y1 }}
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1740205645010-b4dfbe00f51f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjZXV0aWNhbCUyMHRyYWluaW5nJTIwY2VydGlmaWNhdGlvbiUyMGNsYXNzcm9vbXxlbnwxfHx8fDE3NTU1NDY5NjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Training Background"
          className="w-full h-full object-cover rounded-3xl"
        />
      </motion.div>

      {/* Laboratory Training Background */}
      <motion.div 
        className="absolute bottom-20 left-0 w-1/3 h-80 opacity-4"
        style={{ y: y2 }}
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1653241419345-3da52907f135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWJvcmF0b3J5JTIwdHJhaW5pbmclMjBlZHVjYXRpb258ZW58MXx8fHwxNzU1NTQ2OTY1fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Laboratory Training"
          className="w-full h-full object-cover rounded-2xl"
        />
      </motion.div>

      {/* Certification Background */}
      <motion.div 
        className="absolute top-1/2 right-1/4 w-1/4 h-64 opacity-6"
        style={{ y: y3 }}
        animate={{ 
          rotate: [0, 5, -5, 0],
          scale: [1, 1.05, 1]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1659080907099-1706246332a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxwcm9mZXNzaW9uYWwlMjBjZXJ0aWZpY2F0aW9uJTIwZGlwbG9tYXxlbnwxfHx8fDE3NTU1MzA1OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Professional Certification"
          className="w-full h-full object-cover rounded-xl"
        />
      </motion.div>

      {/* Geometric overlay elements */}
      <motion.div 
        className="absolute top-32 left-1/3 w-24 h-24 border-2 border-pharma-primary/10 rounded-full"
        animate={{ 
          rotate: 360,
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.3, 0.1]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />

      <motion.div 
        className="absolute bottom-32 right-1/3 w-16 h-16 bg-pharma-secondary/10 rounded-lg rotate-45"
        animate={{ 
          rotate: [45, 225, 405],
          y: [0, -20, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

// Enhanced Program Card with Background Integration
function ProgramCard({ program, index, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ 
        delay, 
        duration: 0.8,
        type: "spring",
        stiffness: 100
      }}
      className="light-card group hover:shadow-xl transition-all duration-500 relative overflow-hidden"
      whileHover={{ 
        y: -8, 
        scale: 1.02,
        boxShadow: "0 25px 50px rgba(30, 64, 175, 0.15)"
      }}
    >
      {/* Subtle background pattern */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500"
        style={{
          backgroundImage: index % 2 === 0 
            ? `url("https://images.unsplash.com/photo-1646579886135-068c73800308?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400")`
            : `url("https://images.unsplash.com/photo-1673515335586-f9f662c01482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400")`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />

      <div className="relative z-10">
        <motion.div 
          className="flex items-center space-x-4 mb-4"
          whileHover={{ x: 5 }}
        >
          <motion.div 
            className="w-16 h-16 bg-gradient-to-br from-pharma-primary to-pharma-secondary rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300"
            whileHover={{ 
              rotate: [0, -10, 10, 0],
              boxShadow: "0 15px 35px rgba(30, 64, 175, 0.4)"
            }}
            transition={{ duration: 0.6 }}
          >
            {program.icon}
          </motion.div>
          <div>
            <motion.h3 
              className="text-xl font-bold text-light-primary group-hover:text-pharma-primary transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              {program.title}
            </motion.h3>
            <p className="text-light-secondary text-sm">{program.category}</p>
          </div>
        </motion.div>

        <motion.p 
          className="text-light-secondary mb-6 leading-relaxed"
          initial={{ opacity: 0.8 }}
          whileInView={{ opacity: 1 }}
        >
          {program.description}
        </motion.p>

        <div className="space-y-4">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-light-secondary">
              <Clock className="w-4 h-4 text-pharma-primary" />
              <span className="text-sm">{program.duration}</span>
            </div>
            <div className="flex items-center space-x-2 text-light-secondary">
              <Users className="w-4 h-4 text-pharma-primary" />
              <span className="text-sm">{program.format}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {program.topics.map((topic, idx) => (
              <motion.span
                key={idx}
                className="px-3 py-1 bg-light-tag text-light-secondary text-sm rounded-full border border-light-border group-hover:border-pharma-primary/30 transition-colors"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: delay + idx * 0.1 }}
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: "rgba(30, 64, 175, 0.1)"
                }}
              >
                {topic}
              </motion.span>
            ))}
          </div>

          <motion.button 
            className="w-full light-button-primary mt-4 group/btn relative overflow-hidden"
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 10px 25px rgba(30, 64, 175, 0.3)"
            }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-pharma-secondary to-green-600 opacity-0 group-hover/btn:opacity-100 transition-opacity"
              layoutId={`program-bg-${index}`}
            />
            <span className="relative z-10">Enroll Now</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export function TrainingProgramsPage() {
  const heroRef = useRef<HTMLDivElement>(null);

  const programs = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "GMP Foundation Training",
      category: "Core Compliance",
      duration: "3 Days",
      format: "In-Person",
      description: "Comprehensive introduction to Good Manufacturing Practices covering regulatory requirements, documentation, and quality systems essential for pharmaceutical operations.",
      topics: ["GMP Principles", "Documentation", "Quality Systems", "Regulatory Compliance"]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Data Integrity Masterclass",
      category: "Advanced Compliance",
      duration: "2 Days",
      format: "Hybrid",
      description: "In-depth training on data integrity principles, ALCOA+ concepts, and regulatory expectations for maintaining reliable pharmaceutical data throughout the product lifecycle.",
      topics: ["ALCOA+ Principles", "Risk Assessment", "Electronic Records", "Audit Preparation"]
    },
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "Computer System Validation",
      category: "Technical Training",
      duration: "5 Days",
      format: "In-Person",
      description: "Comprehensive CSV training covering GAMP 5 guidelines, risk-based validation approaches, and practical implementation strategies for pharmaceutical computer systems.",
      topics: ["GAMP 5", "Risk Assessment", "Validation Protocols", "21 CFR Part 11"]
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Commissioning & Qualification",
      category: "Engineering",
      duration: "4 Days",
      format: "In-Person",
      description: "Practical training on CQV methodologies, equipment qualification protocols, and facility commissioning processes for pharmaceutical manufacturing environments.",
      topics: ["IQ/OQ/PQ", "Risk Assessment", "Protocol Development", "Acceptance Criteria"]
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Regulatory Writing Workshop",
      category: "Documentation",
      duration: "3 Days",
      format: "Virtual",
      description: "Advanced training on regulatory document preparation, submission strategies, and communication with regulatory authorities for pharmaceutical products.",
      topics: ["Regulatory Strategy", "Document Structure", "Submission Process", "Agency Interaction"]
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Quality Management Systems",
      category: "Management",
      duration: "2 Days",
      format: "Hybrid",
      description: "Strategic training on implementing and maintaining robust quality management systems, covering ICH Q10 guidelines and continuous improvement principles.",
      topics: ["ICH Q10", "Risk Management", "CAPA Systems", "Continuous Improvement"]
    }
  ];

  const benefits = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "Industry-Recognized Certifications",
      description: "Receive certificates that are valued by pharmaceutical companies worldwide"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Expert Instructors",
      description: "Learn from experienced professionals with hands-on industry expertise"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Global Standards",
      description: "Training aligned with international regulatory requirements and best practices"
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Practical Application",
      description: "Real-world case studies and hands-on exercises for immediate implementation"
    }
  ];

  return (
    <div className="min-h-screen bg-light-bg relative overflow-hidden">
      {/* Hero Section with Enhanced Background */}
      <section ref={heroRef} className="py-20 bg-gradient-to-br from-pharma-primary to-blue-800 text-white relative overflow-hidden">
        <TrainingBackgroundElements />
        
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
                  whileHover={{ 
                    rotate: 360, 
                    scale: 1.1,
                    boxShadow: "0 0 30px rgba(255, 255, 255, 0.3)"
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <BookOpen className="w-6 h-6 text-white" />
                </motion.div>
                <span className="text-white/80 font-semibold">Professional Development</span>
              </motion.div>
              
              <motion.h1 
                className="text-4xl md:text-5xl font-bold mb-6"
                animate={{ 
                  textShadow: [
                    "0 0 0px rgba(255, 255, 255, 0)",
                    "0 0 20px rgba(255, 255, 255, 0.3)",
                    "0 0 0px rgba(255, 255, 255, 0)"
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                Pharmaceutical Training Programs
              </motion.h1>
              
              <motion.p 
                className="text-xl text-white/90 mb-8 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Comprehensive training programs designed to enhance your expertise in pharmaceutical 
                validation, compliance, and quality management. Build skills that advance your career 
                and ensure regulatory excellence.
              </motion.p>

              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <motion.button 
                  className="px-8 py-4 bg-white text-pharma-primary rounded-xl font-semibold hover:bg-gray-100 transition-colors group relative overflow-hidden"
                  whileHover={{ 
                    scale: 1.05, 
                    y: -2,
                    boxShadow: "0 15px 35px rgba(255, 255, 255, 0.3)"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-pharma-secondary to-green-600 opacity-0 group-hover:opacity-20 transition-opacity"
                    layoutId="hero-cta-bg"
                  />
                  <span className="relative z-10">Browse Programs</span>
                </motion.button>
                <motion.button 
                  className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-pharma-primary transition-colors"
                  whileHover={{ 
                    scale: 1.05, 
                    y: -2,
                    boxShadow: "0 15px 35px rgba(255, 255, 255, 0.2)"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  Schedule Consultation
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Enhanced Hero Visual with Training Imagery */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <motion.div 
                className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 25px 50px rgba(255, 255, 255, 0.1)"
                }}
              >
                {/* Training statistics with images */}
                <div className="grid grid-cols-2 gap-6">
                  <motion.div 
                    className="text-center relative overflow-hidden rounded-xl p-4"
                    style={{
                      backgroundImage: `url("https://images.unsplash.com/photo-1646579886135-068c73800308?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center"
                    }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="absolute inset-0 bg-pharma-primary/80"></div>
                    <div className="relative z-10">
                      <div className="text-2xl font-bold text-white mb-1">500+</div>
                      <div className="text-xs text-white/90">Professionals Trained</div>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    className="text-center relative overflow-hidden rounded-xl p-4"
                    style={{
                      backgroundImage: `url("https://images.unsplash.com/photo-1673515335586-f9f662c01482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center"
                    }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="absolute inset-0 bg-pharma-secondary/80"></div>
                    <div className="relative z-10">
                      <div className="text-2xl font-bold text-white mb-1">15+</div>
                      <div className="text-xs text-white/90">Training Programs</div>
                    </div>
                  </motion.div>

                  <motion.div 
                    className="text-center relative overflow-hidden rounded-xl p-4"
                    style={{
                      backgroundImage: `url("https://images.unsplash.com/photo-1659080907099-1706246332a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center"
                    }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="absolute inset-0 bg-blue-600/80"></div>
                    <div className="relative z-10">
                      <div className="text-2xl font-bold text-white mb-1">98%</div>
                      <div className="text-xs text-white/90">Satisfaction Rate</div>
                    </div>
                  </motion.div>

                  <motion.div 
                    className="text-center relative overflow-hidden rounded-xl p-4"
                    style={{
                      backgroundImage: `url("https://images.unsplash.com/photo-1653241419345-3da52907f135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center"
                    }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="absolute inset-0 bg-green-600/80"></div>
                    <div className="relative z-10">
                      <div className="text-2xl font-bold text-white mb-1">Global</div>
                      <div className="text-xs text-white/90">Recognition</div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Programs Section with Enhanced Backgrounds */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        {/* Subtle background pattern */}
        <motion.div 
          className="absolute inset-0 opacity-3"
          animate={{ 
            backgroundPosition: ["0% 0%", "100% 100%"]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ 
            backgroundImage: `url("https://images.unsplash.com/photo-1740205645010-b4dfbe00f51f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100")`,
            backgroundSize: "400px 400px",
            backgroundRepeat: "repeat"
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
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-light-primary mb-6"
              whileInView={{ 
                scale: [1, 1.02, 1],
                color: ["#1F2937", "#1E40AF", "#1F2937"]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Professional Training Programs
            </motion.h2>
            <motion.p 
              className="text-xl text-light-secondary max-w-3xl mx-auto"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Choose from our comprehensive range of pharmaceutical training programs designed 
              to meet industry standards and advance your professional development.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <ProgramCard 
                key={index} 
                program={program} 
                index={index}
                delay={index * 0.15} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section with Background Integration */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        {/* Medical seminar background */}
        <motion.div 
          className="absolute top-0 left-0 w-full h-full opacity-3"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1646579886135-068c73800308?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed"
          }}
        />
        <div className="absolute inset-0 bg-white/80"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-light-primary mb-6"
              animate={{ 
                textShadow: [
                  "0 0 0px rgba(30, 64, 175, 0)",
                  "0 0 20px rgba(30, 64, 175, 0.3)",
                  "0 0 0px rgba(30, 64, 175, 0)"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              Why Choose Our Training Programs?
            </motion.h2>
            <motion.p 
              className="text-xl text-light-secondary max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Invest in your professional development with training programs that deliver real-world 
              skills and industry-recognized certifications.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  delay: index * 0.1, 
                  duration: 0.8,
                  type: "spring",
                  stiffness: 100
                }}
                className="text-center light-card group relative overflow-hidden"
                whileHover={{ 
                  y: -10, 
                  scale: 1.02,
                  boxShadow: "0 20px 40px rgba(30, 64, 175, 0.15)"
                }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-pharma-primary/5 to-pharma-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity"
                  layoutId={`benefit-bg-${index}`}
                />
                
                <div className="relative z-10">
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-pharma-primary to-pharma-secondary rounded-2xl flex items-center justify-center text-white mb-4 mx-auto group-hover:scale-110 transition-transform duration-300"
                    whileHover={{ 
                      rotate: 360,
                      boxShadow: "0 15px 35px rgba(30, 64, 175, 0.4)"
                    }}
                    transition={{ duration: 0.6 }}
                  >
                    {benefit.icon}
                  </motion.div>
                  <motion.h3 
                    className="font-bold text-light-primary mb-3"
                    whileHover={{ scale: 1.05, color: "#1E40AF" }}
                  >
                    {benefit.title}
                  </motion.h3>
                  <p className="text-light-secondary text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Ladder Component */}
      <LearningLadder />

      {/* Call to Action with Enhanced Background */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-pharma-primary to-blue-800 text-white relative overflow-hidden">
        {/* Digital learning background */}
        <motion.div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1673515335586-f9f662c01482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200")`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.05, 0.1, 0.05]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-6"
              animate={{ 
                textShadow: [
                  "0 0 0px rgba(255, 255, 255, 0)",
                  "0 0 30px rgba(255, 255, 255, 0.3)",
                  "0 0 0px rgba(255, 255, 255, 0)"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              Ready to Advance Your <span className="text-yellow-300">Career?</span>
            </motion.h2>
            <motion.p 
              className="text-xl text-blue-100 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Join hundreds of professionals who have enhanced their expertise through our comprehensive 
              pharmaceutical training programs. Start your journey today.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <motion.button 
                className="bg-white text-pharma-primary px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors group relative overflow-hidden"
                whileHover={{ 
                  scale: 1.05, 
                  y: -3,
                  boxShadow: "0 15px 35px rgba(255, 255, 255, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-pharma-secondary to-green-600 opacity-0 group-hover:opacity-20 transition-opacity"
                  layoutId="cta-primary-bg"
                />
                <span className="relative z-10">Enroll Now</span>
              </motion.button>
              <motion.button 
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-pharma-primary transition-colors"
                whileHover={{ 
                  scale: 1.05, 
                  y: -3,
                  boxShadow: "0 15px 35px rgba(255, 255, 255, 0.2)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                Download Brochure
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}