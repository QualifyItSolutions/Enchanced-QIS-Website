import { Monitor, Play, Users, Award, BookOpen, Clock, Target, Globe, Download, CheckCircle, Smartphone, Tablet, Laptop, Headphones } from "lucide-react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { LearningLadder } from "../animations/LearningLadder";
import { ImageWithFallback } from "../figma/ImageWithFallback";

// Enhanced Digital Learning Background
function DigitalLearningBackground() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, -150]);
  const y2 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y3 = useTransform(scrollY, [0, 1000], [0, -100]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Digital Learning Platform Background */}
      <motion.div 
        className="absolute top-0 right-0 w-2/3 h-96 opacity-4"
        style={{ y: y1 }}
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1673515335586-f9f662c01482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbGVhcm5pbmclMjBvbmxpbmUlMjB0cmFpbmluZ3xlbnwxfHx8fDE3NTU1NDY5Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Digital Learning Background"
          className="w-full h-full object-cover rounded-3xl"
        />
      </motion.div>

      {/* Online Training Session Background */}
      <motion.div 
        className="absolute bottom-20 left-0 w-1/2 h-80 opacity-3"
        style={{ y: y2 }}
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1646579886135-068c73800308?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdHJhaW5pbmclMjBzZW1pbmFyfGVufDF8fHx8MTc1NTU0Njk3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Online Training Session"
          className="w-full h-full object-cover rounded-2xl"
        />
      </motion.div>

      {/* Professional Certification Background */}
      <motion.div 
        className="absolute top-1/3 right-1/4 w-1/3 h-64 opacity-5"
        style={{ y: y3 }}
        animate={{ 
          rotate: [0, 3, -3, 0],
          scale: [1, 1.05, 1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1659080907099-1706246332a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxwcm9mZXNzaW9uYWwlMjBjZXJ0aWZpY2F0aW9uJTIwZGlwbG9tYXxlbnwxfHx8fDE3NTU1MzA1OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Professional Certification"
          className="w-full h-full object-cover rounded-xl"
        />
      </motion.div>

      {/* Training Classroom Background */}
      <motion.div 
        className="absolute top-2/3 left-1/3 w-1/4 h-48 opacity-4"
        animate={{ 
          y: [0, -20, 0],
          opacity: [0.04, 0.08, 0.04]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1740205645010-b4dfbe00f51f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjZXV0aWNhbCUyMHRyYWluaW5nJTIwY2VydGlmaWNhdGlvbiUyMGNsYXNzcm9vbXxlbnwxfHx8fDE3NTU1NDY5NjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Training Classroom"
          className="w-full h-full object-cover rounded-lg"
        />
      </motion.div>

      {/* Animated tech elements */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-20 h-20 border-2 border-pharma-primary/10 rounded-full"
        animate={{ 
          rotate: 360,
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.3, 0.1]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />

      <motion.div 
        className="absolute bottom-1/3 right-1/3 w-16 h-16 bg-pharma-secondary/10 rounded-lg"
        animate={{ 
          rotate: [0, 180, 360],
          y: [0, -15, 0]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

// Enhanced Module Card with Background
function ModuleCard({ module, index, delay = 0 }) {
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
      {/* Dynamic background based on module type */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-4 transition-opacity duration-500"
        style={{
          backgroundImage: module.category === "Interactive" 
            ? `url("https://images.unsplash.com/photo-1673515335586-f9f662c01482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400")`
            : module.category === "Video-Based"
            ? `url("https://images.unsplash.com/photo-1646579886135-068c73800308?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400")`
            : `url("https://images.unsplash.com/photo-1740205645010-b4dfbe00f51f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400")`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />

      <div className="relative z-10">
        <motion.div 
          className="flex items-center justify-between mb-4"
          whileHover={{ x: 5 }}
        >
          <motion.div 
            className="w-12 h-12 bg-gradient-to-br from-pharma-primary to-pharma-secondary rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300"
            whileHover={{ 
              rotate: [0, -10, 10, 0],
              boxShadow: "0 15px 35px rgba(30, 64, 175, 0.4)"
            }}
            transition={{ duration: 0.6 }}
          >
            {module.icon}
          </motion.div>
          <span className="text-xs text-pharma-primary bg-pharma-primary/10 px-2 py-1 rounded-full">
            {module.category}
          </span>
        </motion.div>

        <motion.h3 
          className="text-lg font-bold text-light-primary mb-2 group-hover:text-pharma-primary transition-colors"
          whileHover={{ scale: 1.05 }}
        >
          {module.title}
        </motion.h3>

        <motion.p 
          className="text-light-secondary mb-4 text-sm leading-relaxed"
          initial={{ opacity: 0.8 }}
          whileInView={{ opacity: 1 }}
        >
          {module.description}
        </motion.p>

        <div className="flex items-center justify-between text-xs text-light-secondary mb-4">
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3" />
            <span>{module.duration}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-3 h-3" />
            <span>{module.level}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {module.topics.map((topic, idx) => (
            <motion.span
              key={idx}
              className="px-2 py-1 bg-light-tag text-light-secondary text-xs rounded-full border border-light-border group-hover:border-pharma-primary/30 transition-colors"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: delay + idx * 0.05 }}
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
          className="w-full light-button-primary text-sm py-2 group/btn relative overflow-hidden"
          whileHover={{ 
            scale: 1.02,
            boxShadow: "0 8px 20px rgba(30, 64, 175, 0.3)"
          }}
          whileTap={{ scale: 0.98 }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-pharma-secondary to-green-600 opacity-0 group-hover/btn:opacity-100 transition-opacity"
            layoutId={`module-bg-${index}`}
          />
          <span className="relative z-10 flex items-center justify-center gap-2">
            <Play className="w-4 h-4" />
            Start Module
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
}

export function DigitalTrainingPage() {
  const heroRef = useRef<HTMLDivElement>(null);

  const modules = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "GMP Fundamentals",
      category: "Interactive",
      duration: "2 hours",
      level: "Beginner",
      description: "Interactive modules covering Good Manufacturing Practices with real-world scenarios and assessments.",
      topics: ["GMP Principles", "Quality Systems", "Documentation"]
    },
    {
      icon: <Monitor className="w-6 h-6" />,
      title: "CSV Essentials",
      category: "Video-Based",
      duration: "3 hours",
      level: "Intermediate",
      description: "Comprehensive video training on Computer System Validation methodologies and implementation.",
      topics: ["GAMP 5", "Risk Assessment", "Validation Protocols"]
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Data Integrity",
      category: "Simulation",
      duration: "1.5 hours",
      level: "Advanced",
      description: "Hands-on simulation exercises for understanding and implementing data integrity principles.",
      topics: ["ALCOA+", "Electronic Records", "Audit Trails"]
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Regulatory Updates",
      category: "Interactive",
      duration: "1 hour",
      level: "All Levels",
      description: "Stay current with latest regulatory changes and industry best practices through interactive content.",
      topics: ["FDA Guidelines", "EMA Updates", "ICH Standards"]
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Quality Management",
      category: "Case Study",
      duration: "2.5 hours",
      level: "Intermediate",
      description: "Real-world case studies exploring quality management challenges and solutions.",
      topics: ["QMS Implementation", "CAPA", "Risk Management"]
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Global Compliance",
      category: "Video-Based",
      duration: "2 hours",
      level: "Advanced",
      description: "Understanding international regulatory requirements and harmonization efforts.",
      topics: ["Global Standards", "Harmonization", "Regional Differences"]
    }
  ];

  const features = [
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Learning",
      description: "Access training content on any device, anywhere, anytime"
    },
    {
      icon: <Tablet className="w-8 h-8" />,
      title: "Interactive Content",
      description: "Engaging multimedia content with simulations and assessments"
    },
    {
      icon: <Laptop className="w-8 h-8" />,
      title: "Progress Tracking",
      description: "Monitor your learning progress with detailed analytics"
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: "Expert Support",
      description: "Get help from industry experts through integrated chat support"
    }
  ];

  return (
    <div className="min-h-screen bg-light-bg relative overflow-hidden">
      {/* Hero Section with Enhanced Digital Background */}
      <section ref={heroRef} className="py-20 bg-gradient-to-br from-pharma-primary to-blue-800 text-white relative overflow-hidden">
        <DigitalLearningBackground />
        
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
                  <Monitor className="w-6 h-6 text-white" />
                </motion.div>
                <span className="text-white/80 font-semibold">Digital Learning Platform</span>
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
                Digital Training Modules
              </motion.h1>
              
              <motion.p 
                className="text-xl text-white/90 mb-8 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Experience the future of pharmaceutical education with our interactive digital training modules. 
                Learn at your own pace with cutting-edge technology and expert-designed content.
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
                    layoutId="hero-start-bg"
                  />
                  <span className="relative z-10 flex items-center gap-2">
                    <Play className="w-5 h-5" />
                    Start Learning
                  </span>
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
                  <span className="flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    Free Trial
                  </span>
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Enhanced Hero Visual with Training Platform */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <motion.div 
                className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 25px 50px rgba(255, 255, 255, 0.1)"
                }}
              >
                {/* Platform features with backgrounds */}
                <div className="grid grid-cols-2 gap-4">
                  <motion.div 
                    className="text-center relative overflow-hidden rounded-xl p-6"
                    style={{
                      backgroundImage: `url("https://images.unsplash.com/photo-1673515335586-f9f662c01482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center"
                    }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="absolute inset-0 bg-pharma-primary/85"></div>
                    <div className="relative z-10">
                      <Monitor className="w-8 h-8 text-white mx-auto mb-2" />
                      <div className="text-lg font-bold text-white mb-1">Digital</div>
                      <div className="text-xs text-white/90">Interactive Learning</div>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    className="text-center relative overflow-hidden rounded-xl p-6"
                    style={{
                      backgroundImage: `url("https://images.unsplash.com/photo-1659080907099-1706246332a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center"
                    }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="absolute inset-0 bg-pharma-secondary/85"></div>
                    <div className="relative z-10">
                      <Award className="w-8 h-8 text-white mx-auto mb-2" />
                      <div className="text-lg font-bold text-white mb-1">Certified</div>
                      <div className="text-xs text-white/90">Industry Recognition</div>
                    </div>
                  </motion.div>

                  <motion.div 
                    className="text-center relative overflow-hidden rounded-xl p-6"
                    style={{
                      backgroundImage: `url("https://images.unsplash.com/photo-1646579886135-068c73800308?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center"
                    }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="absolute inset-0 bg-blue-600/85"></div>
                    <div className="relative z-10">
                      <Clock className="w-8 h-8 text-white mx-auto mb-2" />
                      <div className="text-lg font-bold text-white mb-1">Flexible</div>
                      <div className="text-xs text-white/90">Self-Paced Learning</div>
                    </div>
                  </motion.div>

                  <motion.div 
                    className="text-center relative overflow-hidden rounded-xl p-6"
                    style={{
                      backgroundImage: `url("https://images.unsplash.com/photo-1653241419345-3da52907f135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center"
                    }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="absolute inset-0 bg-green-600/85"></div>
                    <div className="relative z-10">
                      <Target className="w-8 h-8 text-white mx-auto mb-2" />
                      <div className="text-lg font-bold text-white mb-1">Expert</div>
                      <div className="text-xs text-white/90">Content Creators</div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Training Modules Section with Enhanced Backgrounds */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        {/* Subtle background pattern */}
        <motion.div 
          className="absolute inset-0 opacity-2"
          animate={{ 
            backgroundPosition: ["0% 0%", "100% 100%"]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          style={{ 
            backgroundImage: `url("https://images.unsplash.com/photo-1673515335586-f9f662c01482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100")`,
            backgroundSize: "300px 300px",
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
              Interactive Training Modules
            </motion.h2>
            <motion.p 
              className="text-xl text-light-secondary max-w-3xl mx-auto"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Explore our comprehensive library of digital training modules designed for 
              pharmaceutical professionals at every career stage.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module, index) => (
              <ModuleCard 
                key={index} 
                module={module} 
                index={index}
                delay={index * 0.1} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features with Background Integration */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        {/* Digital learning background */}
        <motion.div 
          className="absolute top-0 left-0 w-full h-full opacity-3"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1646579886135-068c73800308?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed"
          }}
        />
        <div className="absolute inset-0 bg-white/85"></div>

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
              Platform Features
            </motion.h2>
            <motion.p 
              className="text-xl text-light-secondary max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Experience learning like never before with our advanced digital training platform
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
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
                  layoutId={`feature-bg-${index}`}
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
                    {feature.icon}
                  </motion.div>
                  <motion.h3 
                    className="font-bold text-light-primary mb-3"
                    whileHover={{ scale: 1.05, color: "#1E40AF" }}
                  >
                    {feature.title}
                  </motion.h3>
                  <p className="text-light-secondary text-sm leading-relaxed">
                    {feature.description}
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
        {/* Certification background */}
        <motion.div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1659080907099-1706246332a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200")`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
          animate={{ 
            scale: [1, 1.05, 1],
            opacity: [0.05, 0.1, 0.05]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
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
              Start Your <span className="text-yellow-300">Digital Learning</span> Journey
            </motion.h2>
            <motion.p 
              className="text-xl text-blue-100 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Join thousands of professionals who have advanced their careers through our 
              innovative digital training platform. Get certified and stay ahead in the industry.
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
                  layoutId="cta-access-bg"
                />
                <span className="relative z-10 flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  Get Access Now
                </span>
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
                <span className="flex items-center gap-2">
                  <Download className="w-5 h-5" />
                  Free Demo
                </span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}