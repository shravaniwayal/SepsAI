import { ArrowRight, Activity, Shield, BarChart3, Menu, X, Heart, Zap, TrendingUp, Users, Database, Brain, Bell } from 'lucide-react';
import { useState, useEffect } from 'react';
import aiimage1 from '../assets/ai-image1.jpg';
import aiimage2 from '../assets/ai-image2.jpg';
import aiimage3 from '../assets/ai-image3.jpg';
import aiimage4 from '../assets/ai-image4.jpg';


interface LandingProps {
  onGetStarted: () => void;
  onNavigate: (page: string) => void;
}

const AnimatedCounter = ({ target, label }: { target: number; label: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 30);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="text-center">
      <div className="text-4xl font-bold text-blue-600 mb-2">{count}%</div>
      <p className="text-gray-600">{label}</p>
    </div>
  );
};

const FloatingParticle = ({ delay, duration }: { delay: number; duration: number }) => {
  return (
    <div
      className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-20"
      style={{
        left: `${Math.random() * 100}%`,
        animation: `float ${duration}s linear ${delay}s infinite`,
      }}
    />
  );
};

export default function Landing({ onGetStarted }: LandingProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const NavLink = ({ label, onClick }: { label: string; onClick: () => void }) => (
    <button
      onClick={onClick}
      className="text-gray-700 hover:text-blue-600 font-medium transition-colors relative group"
    >
      {label}
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full" />
    </button>
  );

  const FeatureCard = ({
    icon: Icon,
    title,
    description,
    index,
  }: {
    icon: any;
    title: string;
    description: string;
    index: number;
  }) => (
    <div
      className="group relative bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
      style={{
        animation: `slideInUp 0.6s ease-out ${index * 0.2}s backwards`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -mr-16 -mt-16" />

      <div className="relative z-10">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
          <Icon className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );

  const StatCard = ({ value, label }: { value: string; label: string }) => (
    <div className="text-center transform hover:scale-105 transition-transform duration-300">
      <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-2">
        {value}
      </div>
      <p className="text-gray-600 font-medium">{label}</p>
    </div>
  );

  const TeamMember = ({
    name,
    role,
    initials,
    index,
  }: {
    name: string;
    role: string;
    initials: string;
    index: number;
  }) => (
    <div
      className="group text-center"
      style={{
        animation: `fadeInUp 0.8s ease-out ${index * 0.15}s backwards`,
      }}
    >
      <div className="relative inline-block mb-4">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
          {initials}
        </div>
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-1">{name}</h3>
      <p className="text-blue-600 font-medium text-sm">{role}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-40px) translateX(-10px); }
          75% { transform: translateY(-20px) translateX(10px); }
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
          50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.6); }
        }

        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .animate-pulse-glow {
          animation: pulse-glow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        .animate-float-slow {
          animation: float-slow 4s ease-in-out infinite;
        }
      `}</style>

      <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md backdrop-blur-lg bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">
                SepsAI
              </span>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>

            <div className="hidden lg:flex items-center space-x-8">
              <NavLink label="Home" onClick={() => window.scrollTo(0, 0)} />
              <NavLink label="About" onClick={() => scrollToSection('about')} />
              <NavLink label="Features" onClick={() => scrollToSection('features')} />
              <button
                onClick={onGetStarted}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 font-medium"
              >
                Login
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden pb-4 space-y-3 border-t pt-4 animate-in fade-in duration-200">
              <NavLink label="Home" onClick={() => window.scrollTo(0, 0)} />
              <NavLink label="About" onClick={() => scrollToSection('about')} />
              <NavLink label="Features" onClick={() => scrollToSection('features')} />
              <button
                onClick={onGetStarted}
                className="w-full bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-all duration-300 font-medium"
              >
                Login
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section - Matching Image 2 */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white pt-28">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full border border-green-500 shadow-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-gray-700">Real-time Monitoring</span>
            </div>

            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                SepsAI<br />
                <span className="text-blue-600">Sepsis Detection System</span>
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed">
                AI-powered early detection for better patient outcomes. Revolutionary technology that saves lives through intelligent monitoring.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onGetStarted}
                className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 font-medium shadow-md"
              >
                <Activity className="w-5 h-5" />
                <span>Get Started</span>
              </button>

              <button
                onClick={() => scrollToSection('about')}
                className="flex items-center justify-center space-x-2 border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-all duration-300 font-medium"
              >
                <Activity className="w-5 h-5" />
                <span>Learn More</span>
              </button>
            </div>

            <div className="flex gap-12 pt-4">
              <div>
                <div className="text-4xl font-bold text-blue-600">99.2%</div>
                <p className="text-gray-600 text-sm">Accuracy</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-600">&lt;2min</div>
                <p className="text-gray-600 text-sm">Response Time</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-600">24/7</div>
                <p className="text-gray-600 text-sm">Monitoring</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute top-8 right-8 bg-white px-4 py-2 rounded-lg shadow-lg flex items-center space-x-2 z-10">
              <Shield className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">Secure & Reliable</span>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={aiimage4} 
                alt="Doctor using AI system"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Sepsis Section - Matching Image 3 */}
      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Understanding Sepsis & AI Detection
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Sepsis is a life-threatening condition that requires immediate attention. Our AI system revolutionizes early detection for better patient outcomes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-900">What is Sepsis?</h3>

              <p className="text-lg text-gray-600 leading-relaxed">
                Sepsis occurs when the body's response to infection causes injury to its own tissues and organs. It's a medical emergency that can lead to severe complications if not treated quickly.
              </p>

              <div className="bg-blue-50 rounded-2xl p-6 space-y-4">
                <h4 className="font-bold text-gray-900 text-lg">Key Facts:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">Affects 1.7 million adults in the US annually</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">Early detection can reduce mortality by 50%</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">Time-sensitive condition requiring immediate care</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="relative">
              <img 
                src={aiimage2} 
                alt="Medical illustration showing sepsis in human body"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

            {/* How AI Detects Section - Matching Image 1 */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How AI Detects Sepsis Risk
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our advanced machine learning algorithms analyze multiple patient parameters to provide early warning signs of sepsis development.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
                <Database className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Data Collection</h3>
              <p className="text-gray-600">
                Continuous monitoring of vital signs, lab results, and patient history
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
                <Brain className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">AI Analysis</h3>
              <p className="text-gray-600">
                Machine learning algorithms process patterns and identify risk factors
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
                <Bell className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Early Alert</h3>
              <p className="text-gray-600">
                Real-time notifications enable immediate medical intervention
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-100 to-blue-50 rounded-3xl p-12 shadow-lg">
            <img 
              src={aiimage1} 
              alt="AI Detection Process Diagram"
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Why Choose SepsAI Section - Matching Image 1 */}
      <section id = "features" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Why Choose SepsAI?
              </h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Brain className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Advanced AI Technology</h3>
                    <p className="text-gray-600 leading-relaxed">
                      State-of-the-art machine learning algorithms trained on extensive medical datasets.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Patient-Centered Care</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Designed to improve patient outcomes through early intervention and continuous monitoring.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Healthcare Team Support</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Seamless integration with existing workflows and clinical decision-making processes.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img 
                src={aiimage3} 
                alt="Modern hospital operating room with AI technology"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Powerful Features Section - Matching Image 2 */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Powerful Features for Healthcare Professionals
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Advanced AI technology designed specifically for medical environments, providing the tools you need for effective sepsis detection and management.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Activity className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Real-Time Prediction</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Continuous monitoring and instant analysis of patient data for immediate sepsis risk assessment.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  24/7 monitoring
                </li>
                <li className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Instant alerts
                </li>
                <li className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Live dashboard
                </li>
              </ul>
              <button className="mt-6 text-blue-600 font-semibold flex items-center hover:gap-2 transition-all">
                Learn more <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Secure Data Handling</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                HIPAA-compliant security measures ensure patient data privacy and regulatory compliance.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  End-to-end encryption
                </li>
                <li className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  HIPAA compliant
                </li>
                <li className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Audit trails
                </li>
              </ul>
              <button className="mt-6 text-blue-600 font-semibold flex items-center hover:gap-2 transition-all">
                Learn more <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Instant History Tracking</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Comprehensive patient history and prediction logs for better clinical decision making.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Complete records
                </li>
                <li className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Trend analysis
                </li>
                <li className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Export capabilities
                </li>
              </ul>
              <button className="mt-6 text-blue-600 font-semibold flex items-center hover:gap-2 transition-all">
                Learn more <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      </section>


      <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-72 h-72 bg-blue-600 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-black">SepsAI</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                AI-powered sepsis detection for better patient outcomes and faster intervention.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Navigation</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li>
                  <button onClick={() => window.scrollTo(0, 0)} className="hover:text-blue-400 transition">
                    Home
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('about')} className="hover:text-blue-400 transition">
                    About
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('features')} className="hover:text-blue-400 transition">
                    Features
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Legal</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    HIPAA Compliance
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Contact</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li>
                  <a href="mailto:info@sepsai.com" className="hover:text-blue-400 transition">
                    info@sepsai.com
                  </a>
                </li>
                <li>
                  <a href="mailto:support@sepsai.com" className="hover:text-blue-400 transition">
                    support@sepsai.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-12">
            <p className="text-center text-gray-500 text-sm">
              &copy; 2024 SepsAI. All rights reserved. This system is for healthcare professionals.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}