import { MapPin, Phone, Mail, Clock, Send, User, MessageSquare, Building, Star, Zap, Shield } from "lucide-react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { useState, useRef } from "react";
import { AnimatedText } from "../animations/ScrollAnimations";

// Enhanced Scroll Progress Indicator for Contact Page
function ScrollProgressIndicator() {
  const { scrollYProgress } = useScroll();
  
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-pharma-primary via-green-500 to-blue-600 origin-left z-50"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

// Parallax Background Elements
function ParallaxElements() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, -150]);
  const y2 = useTransform(scrollY, [0, 1000], [0, 200]);
  const rotate = useTransform(scrollY, [0, 1000], [0, 360]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div 
        className="absolute top-32 right-16 w-28 h-28 border-2 border-pharma-primary/15 rounded-full"
        style={{ y: y1, rotate }}
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.5, 0.2],
          borderColor: ["rgba(30, 64, 175, 0.15)", "rgba(5, 150, 105, 0.3)", "rgba(30, 64, 175, 0.15)"]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div 
        className="absolute bottom-32 left-20 w-20 h-20 bg-gradient-to-br from-green-400/20 to-blue-500/20 rounded-lg rotate-45"
        style={{ y: y2 }}
        animate={{ 
          rotate: [45, 225, 405],
          scale: [1, 1.4, 1],
          opacity: [0.3, 0.7, 0.3]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      <motion.div 
        className="absolute top-2/3 left-1/4 w-12 h-12 bg-pharma-secondary/20 rounded-full"
        animate={{ 
          y: [-25, 25, -25],
          x: [-10, 10, -10],
          scale: [1, 1.2, 1],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating particles */}
      {Array.from({ length: 8 }, (_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-pharma-primary/30 rounded-full"
          style={{
            left: `${20 + i * 10}%`,
            top: `${30 + i * 5}%`
          }}
          animate={{
            y: [0, -50, 0],
            opacity: [0, 1, 0],
            scale: [0.5, 1.5, 0.5]
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}

// Enhanced Form Field Component
function AnimatedFormField({ children, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30, rotateY: -15 }}
      animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : undefined}
      transition={{ 
        delay, 
        duration: 0.6,
        type: "spring",
        stiffness: 100
      }}
    >
      {children}
    </motion.div>
  );
}

// Floating Contact Info Card
function FloatingContactCard({ children, delay = 0, index = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ 
        delay, 
        duration: 0.8,
        type: "spring",
        stiffness: 80
      }}
      whileHover={{ 
        y: -8, 
        scale: 1.02,
        boxShadow: "0 20px 40px rgba(30, 64, 175, 0.15)",
        rotateY: index % 2 === 0 ? 5 : -5
      }}
      className="relative group"
    >
      {children}
    </motion.div>
  );
}

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Office Address",
      details: [
        "Floor No.: First Floor, Flat No.: G2",
        "Harsha Homes, Nizampet",
        "Near Vignan School, Venkataraya Nagar",
        "Hyderabad, Telangana - 500090",
        "India"
      ]
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone Numbers",
      details: [
        "+91 8019426810",
        "+91 8019426812"
      ]
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Address",
      details: [
        "info@qualifyitsolutions.com"
      ]
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Working Hours",
      details: [
        "Monday - Friday: 9:00 AM - 6:00 PM",
        "Saturday: 9:00 AM - 6:00 PM",
        "Sunday: Closed"
      ]
    }
  ];

  const services = [
    "Computer System Validation (CSV)",
    "Commissioning & Qualification (CQV)",
    "Excel Sheet Validation",
    "Pharmaceutical Training",
    "Data Logger Supplies",
    "General Inquiry"
  ];

  const benefits = [
    { icon: <Zap className="w-5 h-5" />, text: "24-hour response guarantee" },
    { icon: <Shield className="w-5 h-5" />, text: "Regulatory compliance expertise" },
    { icon: <Star className="w-5 h-5" />, text: "Local support, global standards" }
  ];

  return (
    <div className="min-h-screen bg-light-bg relative overflow-hidden">
      {/* Scroll Progress Indicator */}
      <ScrollProgressIndicator />

      {/* Hero Section with Enhanced Parallax */}
      <section className="py-20 bg-gradient-to-br from-pharma-primary to-blue-800 text-white relative overflow-hidden">
        <ParallaxElements />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <motion.div 
                className="flex items-center justify-center mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <motion.div 
                  className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4"
                  whileHover={{ 
                    rotate: 360, 
                    scale: 1.1,
                    boxShadow: "0 0 25px rgba(255, 255, 255, 0.3)"
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <MessageSquare className="w-6 h-6 text-white" />
                </motion.div>
                <span className="text-white/80 font-semibold">Get In Touch</span>
              </motion.div>
              
              <AnimatedText 
                text="Contact Qualify IT Solutions"
                className="text-4xl md:text-5xl font-bold mb-6"
              />
              
              <motion.p 
                className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                Ready to start your pharmaceutical validation project? Our team of CSV & CQV experts 
                is here to help you achieve regulatory compliance with cost-effective solutions.
              </motion.p>

              {/* Enhanced Benefits Section */}
              <motion.div 
                className="flex flex-wrap justify-center gap-6 mt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                    whileHover={{ 
                      scale: 1.05,
                      backgroundColor: "rgba(255, 255, 255, 0.2)"
                    }}
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="text-green-300"
                    >
                      {benefit.icon}
                    </motion.div>
                    <span className="text-sm text-white/90">{benefit.text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Information & Form with Enhanced Animations */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-12"
              >
                <motion.h2 
                  className="text-2xl font-bold text-light-primary mb-6"
                  whileInView={{ 
                    scale: [1, 1.05, 1],
                    color: ["#1F2937", "#1E40AF", "#1F2937"]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Contact Information
                </motion.h2>
                <motion.p 
                  className="text-light-secondary mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  We're a locally-owned business dedicated to providing top-notch pharmaceutical 
                  validation services. Reach out to us for your project needs.
                </motion.p>
              </motion.div>

              <div className="space-y-8">
                {contactInfo.map((info, index) => (
                  <FloatingContactCard key={index} delay={index * 0.15} index={index}>
                    <div className="flex items-start space-x-4">
                      <motion.div 
                        className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-pharma-primary to-pharma-secondary rounded-xl flex items-center justify-center text-white"
                        whileHover={{ 
                          scale: 1.15,
                          rotate: [0, -10, 10, 0],
                          boxShadow: "0 10px 25px rgba(30, 64, 175, 0.4)"
                        }}
                        transition={{ duration: 0.6 }}
                      >
                        {info.icon}
                      </motion.div>
                      <div>
                        <motion.h3 
                          className="font-bold text-light-primary mb-2"
                          whileHover={{ scale: 1.05, color: "#1E40AF" }}
                        >
                          {info.title}
                        </motion.h3>
                        <div className="space-y-1">
                          {info.details.map((detail, idx) => (
                            <motion.p 
                              key={idx} 
                              className="text-light-secondary text-sm"
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.15 + idx * 0.05, duration: 0.4 }}
                              whileHover={{ x: 5, color: "#1E40AF" }}
                            >
                              {detail}
                            </motion.p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </FloatingContactCard>
                ))}
              </div>
            </div>

            {/* Enhanced Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 50, rotateY: 15 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="light-card relative overflow-hidden group"
                whileHover={{ 
                  boxShadow: "0 25px 50px rgba(30, 64, 175, 0.15)",
                  scale: 1.01
                }}
              >
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-pharma-primary/5 to-pharma-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  layoutId="form-bg"
                />

                <div className="relative z-10">
                  <motion.h2 
                    className="text-2xl font-bold text-light-primary mb-6"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                  >
                    Send Us a Message
                  </motion.h2>
                  <motion.p 
                    className="text-light-secondary mb-8"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                  >
                    Fill out the form below and our team will get back to you within 24 hours 
                    to discuss your pharmaceutical validation requirements.
                  </motion.p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <AnimatedFormField delay={0.1}>
                        <label className="block text-sm font-semibold text-light-primary mb-2">
                          Full Name *
                        </label>
                        <motion.div 
                          className="relative"
                          whileHover={{ scale: 1.02 }}
                          whileFocus={{ scale: 1.02 }}
                        >
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-light-secondary" />
                          <motion.input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="w-full pl-10 pr-4 py-3 border border-light-color rounded-xl focus:ring-2 focus:ring-pharma-primary focus:border-transparent transition-all duration-300"
                            placeholder="Enter your full name"
                            whileFocus={{ 
                              borderColor: "#1E40AF",
                              boxShadow: "0 0 0 3px rgba(30, 64, 175, 0.1)"
                            }}
                          />
                        </motion.div>
                      </AnimatedFormField>
                      
                      <AnimatedFormField delay={0.15}>
                        <label className="block text-sm font-semibold text-light-primary mb-2">
                          Email Address *
                        </label>
                        <motion.div 
                          className="relative"
                          whileHover={{ scale: 1.02 }}
                        >
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-light-secondary" />
                          <motion.input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className="w-full pl-10 pr-4 py-3 border border-light-color rounded-xl focus:ring-2 focus:ring-pharma-primary focus:border-transparent transition-all duration-300"
                            placeholder="Enter your email address"
                            whileFocus={{ 
                              borderColor: "#1E40AF",
                              boxShadow: "0 0 0 3px rgba(30, 64, 175, 0.1)"
                            }}
                          />
                        </motion.div>
                      </AnimatedFormField>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <AnimatedFormField delay={0.2}>
                        <label className="block text-sm font-semibold text-light-primary mb-2">
                          Company Name
                        </label>
                        <motion.div 
                          className="relative"
                          whileHover={{ scale: 1.02 }}
                        >
                          <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-light-secondary" />
                          <motion.input
                            type="text"
                            value={formData.company}
                            onChange={(e) => setFormData({...formData, company: e.target.value})}
                            className="w-full pl-10 pr-4 py-3 border border-light-color rounded-xl focus:ring-2 focus:ring-pharma-primary focus:border-transparent transition-all duration-300"
                            placeholder="Enter your company name"
                            whileFocus={{ 
                              borderColor: "#1E40AF",
                              boxShadow: "0 0 0 3px rgba(30, 64, 175, 0.1)"
                            }}
                          />
                        </motion.div>
                      </AnimatedFormField>
                      
                      <AnimatedFormField delay={0.25}>
                        <label className="block text-sm font-semibold text-light-primary mb-2">
                          Service Interest
                        </label>
                        <motion.select
                          value={formData.service}
                          onChange={(e) => setFormData({...formData, service: e.target.value})}
                          className="w-full px-4 py-3 border border-light-color rounded-xl focus:ring-2 focus:ring-pharma-primary focus:border-transparent transition-all duration-300"
                          whileHover={{ scale: 1.02 }}
                          whileFocus={{ 
                            borderColor: "#1E40AF",
                            boxShadow: "0 0 0 3px rgba(30, 64, 175, 0.1)"
                          }}
                        >
                          <option value="">Select a service</option>
                          {services.map((service, index) => (
                            <option key={index} value={service}>{service}</option>
                          ))}
                        </motion.select>
                      </AnimatedFormField>
                    </div>
                    
                    <AnimatedFormField delay={0.3}>
                      <label className="block text-sm font-semibold text-light-primary mb-2">
                        Project Details *
                      </label>
                      <motion.div 
                        className="relative"
                        whileHover={{ scale: 1.01 }}
                      >
                        <MessageSquare className="absolute left-3 top-4 w-5 h-5 text-light-secondary" />
                        <motion.textarea
                          rows={6}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                          className="w-full pl-10 pr-4 py-3 border border-light-color rounded-xl focus:ring-2 focus:ring-pharma-primary focus:border-transparent transition-all duration-300"
                          placeholder="Tell us about your validation requirements, timeline, regulatory standards, and project scope..."
                          whileFocus={{ 
                            borderColor: "#1E40AF",
                            boxShadow: "0 0 0 3px rgba(30, 64, 175, 0.1)"
                          }}
                        />
                      </motion.div>
                    </AnimatedFormField>
                    
                    <AnimatedFormField delay={0.35}>
                      <div className="flex flex-col sm:flex-row gap-4">
                        <motion.button
                          type="submit"
                          className="light-button-primary flex items-center justify-center gap-2 flex-1 relative overflow-hidden group"
                          whileHover={{ 
                            scale: 1.02, 
                            y: -2,
                            boxShadow: "0 10px 25px rgba(30, 64, 175, 0.3)"
                          }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-pharma-secondary to-green-600 opacity-0 group-hover:opacity-100 transition-opacity"
                            layoutId="submit-bg"
                          />
                          <motion.span className="relative z-10 flex items-center gap-2">
                            <Send className="w-5 h-5" />
                            Send Message
                          </motion.span>
                        </motion.button>
                        
                        <motion.button
                          type="button"
                          className="light-button-secondary px-8 py-3"
                          whileHover={{ 
                            scale: 1.02, 
                            y: -2,
                            backgroundColor: "rgba(30, 64, 175, 0.1)"
                          }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Schedule Call
                        </motion.button>
                      </div>
                    </AnimatedFormField>

                    <motion.p 
                      className="text-sm text-light-secondary text-center"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                    >
                      By submitting this form, you agree to our privacy policy. 
                      We'll respond within 24 hours with a customized validation approach.
                    </motion.p>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Map Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        {/* Animated background pattern */}
        <motion.div 
          className="absolute inset-0 opacity-5"
          animate={{ 
            backgroundPosition: ["0% 0%", "100% 100%"]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px"
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <AnimatedText 
              text="Find Our Office"
              className="text-3xl font-bold text-light-primary mb-4"
            />
            <motion.p 
              className="text-xl text-light-secondary"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Visit us at our Hyderabad office in Nizampet, near Vignan School
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50, rotateX: -15 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden group"
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)"
            }}
          >
            <motion.div 
              className="h-96 bg-gradient-to-br from-pharma-primary to-pharma-secondary flex items-center justify-center relative overflow-hidden"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
            >
              {/* Animated map elements */}
              <motion.div 
                className="absolute top-8 left-8 w-16 h-16 border-2 border-white/30 rounded-full"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute bottom-8 right-8 w-12 h-12 bg-white/20 rounded-lg"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 45, 0]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              <div className="text-center text-white relative z-10">
                <motion.div
                  animate={{ 
                    y: [0, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <MapPin className="w-16 h-16 mx-auto mb-4" />
                </motion.div>
                <motion.h3 
                  className="text-2xl font-bold mb-2"
                  whileHover={{ scale: 1.05 }}
                >
                  Qualify IT Solutions
                </motion.h3>
                <motion.p 
                  className="text-white/90"
                  initial={{ opacity: 0.7 }}
                  whileInView={{ opacity: 1 }}
                >
                  Hyderabad, Telangana
                </motion.p>
                <motion.p 
                  className="text-sm text-white/80 mt-2"
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Interactive map integration available
                </motion.p>
              </div>
            </motion.div>
            
            <motion.div 
              className="p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <div className="text-center">
                <motion.h4 
                  className="font-bold text-light-primary mb-3"
                  whileHover={{ scale: 1.05, color: "#1E40AF" }}
                >
                  Complete Address:
                </motion.h4>
                <motion.p 
                  className="text-light-secondary text-sm leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  Floor No.: First Floor, Flat No.: G2<br />
                  Harsha Homes, Nizampet<br />
                  Near Vignan School, Venkataraya Nagar<br />
                  Hyderabad, Telangana - 500090<br />
                  India
                </motion.p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Call-to-Action Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-pharma-primary to-blue-800 text-white relative overflow-hidden">
        {/* Animated background elements */}
        <motion.div 
          className="absolute inset-0 opacity-10"
          animate={{ 
            backgroundPosition: ["0% 0%", "200% 200%"]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='white' fill-opacity='0.1'%3E%3Cpath d='M0 40s5-10 10-10 10 10 20 10 10-10 20-10v20H0v-10z'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "400px 40px"
          }}
        />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2 
              className="text-3xl font-bold mb-6"
              animate={{ 
                textShadow: [
                  "0 0 0px rgba(255, 255, 255, 0)",
                  "0 0 20px rgba(255, 255, 255, 0.3)",
                  "0 0 0px rgba(255, 255, 255, 0)"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              Ready to Start Your Project?
            </motion.h2>
            <motion.p 
              className="text-xl text-blue-100 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Our team of CSV & CQV engineers is ready to take your project from concept to operation. 
              Contact us today for a free consultation.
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
                  className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 opacity-0 group-hover:opacity-20 transition-opacity"
                  layoutId="cta-bg"
                />
                <span className="relative z-10">Call Now: +91 8019426810</span>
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
                Email Us
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}