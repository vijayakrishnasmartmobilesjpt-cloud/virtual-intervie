'use client';

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Brain, 
  FileText, 
  BarChart3, 
  Users, 
  Video, 
  MessageSquare,
  Upload,
  Search,
  Target,
  Monitor,
  Mic,
  TrendingUp,
  Smartphone,
  BarChart,
  Mail,
  Menu,
  X,
  ArrowRight,
  Star,
  Shield,
  Zap,
  CheckCircle,
  Github,
  Twitter,
  Linkedin
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();

  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'Process', href: '#process' },
    { name: 'AI Interview', href: '#interview' },
    { name: 'Feedback', href: '#feedback' },
    { name: 'Contact', href: '#contact' },
  ];

  const features = [
    {
      icon: Upload,
      title: 'Resume Upload & Parsing',
      description: 'Advanced AI parsing extracts key information from any resume format instantly.',
      gradient: 'from-cyan-400 to-blue-600'
    },
    {
      icon: Search,
      title: 'Detailed Resume Analysis',
      description: 'Deep learning algorithms analyze skills, experience, and qualifications.',
      gradient: 'from-purple-400 to-pink-600'
    },
    {
      icon: Target,
      title: 'ATS Scoring',
      description: 'Automated Tracking System compatibility scoring for better visibility.',
      gradient: 'from-emerald-400 to-cyan-600'
    },
    {
      icon: Monitor,
      title: 'Virtual HR Dashboard',
      description: 'Comprehensive admin interface for managing recruitment processes.',
      gradient: 'from-orange-400 to-red-600'
    },
    {
      icon: Video,
      title: 'AI Video Interview',
      description: 'Intelligent video interviews with real-time emotion and voice analysis.',
      gradient: 'from-indigo-400 to-purple-600'
    },
    {
      icon: TrendingUp,
      title: 'Automated Feedback & Enhancement',
      description: 'Personalized feedback and skill improvement recommendations.',
      gradient: 'from-teal-400 to-green-600'
    }
  ];

  const processSteps = [
    {
      title: 'Resume Upload and Parsing',
      description: 'Our advanced AI system accepts resumes in multiple formats (PDF, DOC, DOCX) and automatically extracts relevant information including personal details, work experience, education, and skills.',
      icon: FileText,
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Resume Analysis',
      description: 'Deep learning algorithms analyze the parsed data to understand candidate qualifications, experience levels, and skill proficiency across different domains.',
      icon: BarChart3,
      image: 'https://images.pexels.com/photos/669610/pexels-photo-669610.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'ATS Scoring',
      description: 'Automated Tracking System compatibility analysis provides scoring based on keyword matching, formatting, and industry standards to improve resume visibility.',
      icon: Star,
      image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Virtual HR Interface',
      description: 'Comprehensive admin dashboard allows HR professionals to review candidate profiles, manage interview schedules, and track recruitment progress efficiently.',
      icon: Users,
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'AI Interview Process',
      description: 'Revolutionary video interview system with real-time emotion detection, voice analysis, and behavioral assessment to evaluate candidate suitability comprehensively.',
      icon: Video,
      image: 'https://images.pexels.com/photos/4560148/pexels-photo-4560148.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Feedback & Improvement',
      description: 'Detailed feedback reports with personalized recommendations for skill enhancement, interview performance improvement, and career development guidance.',
      icon: MessageSquare,
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const tableData = [
    { stage: 'Resume Upload', functions: 'Multi-format parsing, Data extraction, Validation' },
    { stage: 'Analysis', functions: 'Skill assessment, Experience evaluation, Qualification matching' },
    { stage: 'ATS Scoring', functions: 'Keyword optimization, Format compliance, Visibility enhancement' },
    { stage: 'HR Dashboard', functions: 'Candidate management, Interview scheduling, Progress tracking' },
    { stage: 'AI Interview', functions: 'Emotion analysis, Voice recognition, Behavioral assessment' },
    { stage: 'Feedback', functions: 'Performance evaluation, Skill recommendations, Career guidance' },
    { stage: 'Communication', functions: 'Automated notifications, Status updates, Report generation' },
    { stage: 'Analytics', functions: 'Recruitment metrics, Success tracking, Performance insights' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-black/80 backdrop-blur-lg border-b border-white/10' 
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <motion.div
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
            >
              <Brain className="w-8 h-8 text-cyan-400" />
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                AI Recruit
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navigationItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="text-gray-300 hover:text-cyan-400 transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  {item.name}
                </motion.a>
              ))}
              
              {/* Auth Buttons */}
              <div className="flex items-center space-x-3 ml-6 pl-6 border-l border-gray-700">
                <motion.button
                  className="text-gray-300 hover:text-white transition-colors duration-300 px-4 py-2 rounded-lg hover:bg-gray-800/50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  onClick={() => window.location.href = '/signin'}
                >
                  Sign In
                </motion.button>
                <motion.button
                  className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-6 py-2 rounded-lg font-medium shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(6, 182, 212, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  onClick={() => window.location.href = '/signup'}
                >
                  Sign Up
                </motion.button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white p-2 hover:bg-gray-800/50 rounded-lg transition-all duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <motion.div
                initial={false}
                animate={{ rotate: isMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="md:hidden fixed inset-x-0 top-[72px] bg-black/95 backdrop-blur-xl border-t border-gray-700/50 z-50"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="px-4 py-4 space-y-3 max-h-[calc(100vh-72px)] overflow-y-auto">
                {navigationItems.map((item) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    className="block py-3 px-4 text-gray-300 hover:text-cyan-400 hover:bg-gray-800/50 rounded-lg transition-all duration-300"
                    onClick={() => setIsMenuOpen(false)}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {item.name}
                  </motion.a>
                ))}
                
                {/* Mobile Auth Buttons */}
                <motion.div 
                  className="pt-4 border-t border-gray-700/50 space-y-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <motion.button
                    className="w-full text-left py-3 px-4 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-300"
                    onClick={() => {
                      setIsMenuOpen(false);
                      window.location.href = '/signin';
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Sign In
                  </motion.button>
                  <motion.button
                    className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white py-3 px-4 rounded-lg font-medium shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
                    onClick={() => {
                      setIsMenuOpen(false);
                      window.location.href = '/signup';
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Sign Up
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-cyan-900/30 via-purple-900/30 to-pink-900/30"
          style={{ y: heroY, opacity: heroOpacity }}
        />
        
        {/* Enhanced background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, #06b6d4 0%, transparent 50%), 
                             radial-gradient(circle at 75% 75%, #8b5cf6 0%, transparent 50%)`
          }} />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8"
          >
            <div className="relative w-64 h-64 mx-auto mb-8">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full opacity-30 blur-sm"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360] 
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "linear" 
                }}
              />
              <motion.div
                className="absolute inset-4 bg-gradient-to-r from-purple-400 to-cyan-600 rounded-full opacity-40 blur-sm"
                animate={{ 
                  scale: [1.2, 1, 1.2],
                  rotate: [360, 180, 0] 
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "linear" 
                }}
              />
              <motion.div
                className="absolute inset-8 bg-black/40 border border-cyan-500/30 rounded-full backdrop-blur-xl flex items-center justify-center shadow-2xl shadow-cyan-500/20"
                whileHover={{ scale: 1.1 }}
              >
                <Brain className="w-24 h-24 text-cyan-400 drop-shadow-lg" />
              </motion.div>
            </div>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              AI-Powered
            </span>
            <br />
            <span className="text-white">Recruitment Automation</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            From resume parsing to AI-driven interviews — all in one platform.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-8 py-3 text-lg group shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300"
            >
              Get Started
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-400 px-8 py-3 text-lg backdrop-blur-sm bg-black/20 transition-all duration-300"
            >
              Learn More
            </Button>
          </motion.div>
        </div>

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full shadow-lg"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.4, 1, 0.4],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </section>

      {/* Features Overview */}
      <section id="features" className="py-20 relative bg-gradient-to-b from-black to-gray-900">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Powerful Features
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Experience the future of recruitment with our comprehensive AI-powered platform
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="bg-gray-800/30 border-gray-700/30 backdrop-blur-xl hover:bg-gray-800/50 hover:border-gray-600/50 transition-all duration-500 h-full group shadow-xl hover:shadow-2xl hover:shadow-cyan-500/10">
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${feature.gradient} p-3 mb-4 mx-auto shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}>
                      <feature.icon className="w-full h-full text-white" />
                    </div>
                    <CardTitle className="text-xl text-center text-white group-hover:text-cyan-300 transition-colors duration-300">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-400 text-center group-hover:text-gray-300 transition-colors duration-300">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Sections */}
      <section id="process" className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-cyan-500 bg-clip-text text-transparent">
                Our Process
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A comprehensive step-by-step approach to modernize your recruitment workflow
            </p>
          </motion.div>

          <div className="space-y-20">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                className={`flex flex-col lg:flex-row items-center gap-12 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="flex-1 space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full p-3 shadow-lg shadow-cyan-500/30">
                      <step.icon className="w-full h-full text-white" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white">{step.title}</h3>
                  </div>
                  <p className="text-lg text-gray-400 leading-relaxed">{step.description}</p>
                </div>

                <motion.div
                  className="flex-1"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 to-purple-600/30 rounded-lg blur-sm group-hover:blur-md transition-all duration-300" />
                    <img
                      src={step.image}
                      alt={step.title}
                      className="relative w-full h-64 object-cover rounded-lg border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-300"
                    />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Flow Table */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/2 left-0 w-72 h-72 bg-emerald-500 rounded-full blur-3xl" />
          <div className="absolute top-1/2 right-0 w-72 h-72 bg-cyan-500 rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                Process Flow Summary
              </span>
            </h2>
          </motion.div>

          <motion.div
            className="overflow-x-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <table className="w-full bg-gray-800/30 backdrop-blur-xl rounded-lg overflow-hidden border border-gray-700/30 shadow-2xl">
              <thead>
                <tr className="bg-gradient-to-r from-cyan-600 to-purple-600 shadow-lg">
                  <th className="px-6 py-4 text-left text-white font-semibold text-lg">Stage</th>
                  <th className="px-6 py-4 text-left text-white font-semibold text-lg">Key Functions</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, index) => (
                  <motion.tr
                    key={row.stage}
                    className="border-b border-gray-700/30 hover:bg-gray-700/20 transition-all duration-300"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <td className="px-6 py-4 font-medium text-cyan-400 text-lg">{row.stage}</td>
                    <td className="px-6 py-4 text-gray-300 text-base">{row.functions}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-b from-gray-900 to-black">
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'linear-gradient(45deg, rgba(6, 182, 212, 0.4), rgba(168, 85, 247, 0.4), rgba(236, 72, 153, 0.4))',
              'linear-gradient(135deg, rgba(168, 85, 247, 0.4), rgba(236, 72, 153, 0.4), rgba(6, 182, 212, 0.4))',
              'linear-gradient(225deg, rgba(236, 72, 153, 0.4), rgba(6, 182, 212, 0.4), rgba(168, 85, 247, 0.4))',
            ]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Ready to Transform
              </span>
              <br />
              <span className="text-white">Your Recruitment Process?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of companies already using our AI-powered platform to streamline their hiring process and find the perfect candidates.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-12 py-4 text-xl group shadow-2xl shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-300"
              >
                Request a Demo
                <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black/90 border-t border-gray-800/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Brain className="w-8 h-8 text-cyan-400" />
                <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                  AI Recruit
                </span>
              </div>
              <p className="text-gray-500">
                Revolutionizing recruitment with artificial intelligence and advanced automation.
              </p>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4 text-lg">Product</h3>
              <ul className="space-y-2">
                <li><a href="#features" className="text-gray-500 hover:text-cyan-400 transition-colors duration-300">Features</a></li>
                <li><a href="#process" className="text-gray-500 hover:text-cyan-400 transition-colors duration-300">Process</a></li>
                <li><a href="#interview" className="text-gray-500 hover:text-cyan-400 transition-colors duration-300">AI Interview</a></li>
                <li><a href="#feedback" className="text-gray-500 hover:text-cyan-400 transition-colors duration-300">Feedback</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4 text-lg">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors duration-300">About Us</a></li>
                <li><a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors duration-300">Careers</a></li>
                <li><a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors duration-300">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors duration-300">Terms of Service</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4 text-lg">Connect</h3>
              <div className="flex space-x-4">
                <motion.a
                  href="#"
                  className="text-gray-500 hover:text-cyan-400 transition-colors duration-300"
                  whileHover={{ scale: 1.2 }}
                >
                  <Twitter className="w-6 h-6" />
                </motion.a>
                <motion.a
                  href="#"
                  className="text-gray-500 hover:text-cyan-400 transition-colors duration-300"
                  whileHover={{ scale: 1.2 }}
                >
                  <Linkedin className="w-6 h-6" />
                </motion.a>
                <motion.a
                  href="#"
                  className="text-gray-500 hover:text-cyan-400 transition-colors duration-300"
                  whileHover={{ scale: 1.2 }}
                >
                  <Github className="w-6 h-6" />
                </motion.a>
                <motion.a
                  href="#"
                  className="text-gray-500 hover:text-cyan-400 transition-colors duration-300"
                  whileHover={{ scale: 1.2 }}
                >
                  <Mail className="w-6 h-6" />
                </motion.a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-500">
              © 2025 AI Recruit. All rights reserved. Built with ❤️ for the future of recruitment.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;