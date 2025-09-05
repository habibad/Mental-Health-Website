import React, { useState, useEffect } from 'react';
import { ChevronRight, Users, Heart, Calendar, ArrowRight, Menu, X, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Play, Star, Award, Shield, Zap } from 'lucide-react';
import logo from "../logo.jpg";
import TestimonialsCarousel from './TestimonialsCarousel';


const Homepage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [memberCount, setMemberCount] = useState(0);
  const [groupCount, setGroupCount] = useState(0);
  const [eventCount, setEventCount] = useState(0);
  const [isVisible, setIsVisible] = useState({});

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[id]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Count-up animation
  useEffect(() => {
    const timer = setInterval(() => {
      setMemberCount(prev => prev < 1247 ? prev + 23 : 1247);
      setGroupCount(prev => prev < 25 ? prev + 1 : 25);
      setEventCount(prev => prev < 48 ? prev + 2 : 48);
    }, 80);

    return () => clearInterval(timer);
  }, []);

  // Auto-slide for hero background
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Modern Logo Component
  const Logo = ({ className = "h-14 w-auto" }) => (
    <div className={`${className} flex items-center space-x-3`}>
      {/* <div className="relative">
        <svg viewBox="0 0 60 60" className="h-12 w-12">
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          <path
            d="M30 10 C22 4, 12 4, 12 18 C12 28, 22 38, 30 50 C38 38, 48 28, 48 18 C48 4, 38 4, 30 10 Z"
            fill="url(#logoGradient)"
            className="drop-shadow-lg"
          />
          <circle cx="30" cy="20" r="8" fill="white" opacity="0.3" />
          <circle cx="30" cy="20" r="4" fill="white" opacity="0.6" />
        </svg>
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-400 rounded-full animate-pulse"></div>
      </div>
      <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
        MindCare
      </span> */}
      <img src={logo} alt="Logo" className="h-40 w-40 object-cover position: static" />

    </div>
  );

  const events = [
    {
      id: 1,
      title: "Weekly Support Circle",
      date: "Sep 12, 2025",
      time: "6:00 PM",
      location: "Community Center",
      attendees: 24,
      category: "Support Group"
    },
    {
      id: 2,
      title: "Mental Health Workshop",
      date: "Sep 20, 2025",
      time: "2:00 PM",
      location: "Online",
      attendees: 156,
      category: "Workshop"
    },
    {
      id: 3,
      title: "Mindfulness Retreat",
      date: "Oct 5, 2025",
      time: "9:00 AM",
      location: "Wellness Center",
      attendees: 89,
      category: "Retreat"
    }
  ];

  const blogs = [
    {
      id: 1,
      title: "The Science of Mental Resilience",
      date: "Sep 1, 2025",
      readTime: "5 min read",
      category: "Research",
      excerpt: "Discover the latest research on building mental resilience and how small daily practices can create lasting change..."
    },
    {
      id: 2,
      title: "Creating Supportive Communities",
      date: "Aug 28, 2025",
      readTime: "4 min read",
      category: "Community",
      excerpt: "Learn how peer support networks are revolutionizing mental health care and creating stronger communities..."
    },
    {
      id: 3,
      title: "Digital Wellness in Modern Life",
      date: "Aug 25, 2025",
      readTime: "6 min read",
      category: "Wellness",
      excerpt: "Navigating the digital age while maintaining mental health balance and meaningful human connections..."
    }
  ];

  // const testimonials = [
  //   {
  //     id: 1,
  //     name: "Sarah M.",
  //     role: "Community Member",
  //     text: "This community transformed my understanding of mental health. The support here is genuine and life-changing.",
  //     rating: 5
  //   },
  //   {
  //     id: 2,
  //     name: "David L.",
  //     role: "Support Group Leader",
  //     text: "Leading groups here has been incredibly fulfilling. Watching people heal and grow together is powerful.",
  //     rating: 5
  //   },
  //   {
  //     id: 3,
  //     name: "Maria R.",
  //     role: "Wellness Advocate",
  //     text: "The resources and community here provided exactly what I needed during my recovery journey.",
  //     rating: 5
  //   },
  //   {
  //     id: 4,
  //     name: "Jesim Rebeka",
  //     role: "chairperson community",
  //     text: "The resources and community here provided exactly what I needed during my recovery journey.",
  //     rating: 5
  //   }
  // ];

  const features = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Compassionate Care",
      description: "Evidence-based support with genuine human connection"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Peer Community",
      description: "Connect with others who understand your journey"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Safe Space",
      description: "Confidential, judgment-free environment for healing"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Proven Results",
      description: "Track record of positive outcomes and lasting change"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* Modern Glassmorphism Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-white/20 shadow-sm">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <Logo />
            
            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center space-x-8">
              {['Home', 'About', 'Support Groups', 'Register', 'Donate', 'Events', 'Resources', 'News', 'Contact'].map((item) => (
                <a key={item} href="#" className="relative text-gray-700 hover:text-indigo-600 font-medium transition-all duration-300 group">
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-cyan-500 group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center space-x-4">
              <button className="bg-gradient-to-r from-indigo-600 to-cyan-500 text-white px-6 py-3 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300">
                Get Support
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="xl:hidden p-3 text-gray-700 hover:text-indigo-600 transition-colors"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="xl:hidden bg-white/95 backdrop-blur-lg border-t border-white/20">
            <nav className="flex flex-col p-6 space-y-4">
              {['Home', 'About', 'Support Groups', 'Register', 'Donate', 'Events', 'Resources', 'News', 'Contact'].map((item) => (
                <a key={item} href="#" className="text-gray-700 hover:text-indigo-600 font-medium py-2 transition-colors">
                  {item}
                </a>
              ))}
              <button className="bg-gradient-to-r from-indigo-600 to-cyan-500 text-white px-6 py-3 rounded-full font-semibold mt-4">
                Get Support
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Dynamic Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/90 via-purple-900/80 to-cyan-900/70"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          
          {/* Floating Elements */}
          <div className="absolute top-20 left-20 w-32 h-32 bg-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-40 right-32 w-48 h-48 bg-indigo-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-purple-400/20 rounded-full blur-2xl animate-pulse delay-500"></div>
        </div>

        {/* Curved divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" className="w-full h-32 fill-gray-50">
            <path d="M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z"></path>
          </svg>
        </div>

        <div className="relative z-10 text-center text-white px-6 max-w-6xl mx-auto pt-20">
          <div className="animate-in slide-in-from-bottom-8 duration-1000">
            <h1 className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-white via-cyan-200 to-indigo-200 bg-clip-text text-transparent leading-tight">
              Healing
              <span className="block text-cyan-300">Together</span>
            </h1>
          </div>
          
          <div className="animate-in slide-in-from-bottom-8 duration-1000 delay-300">
            <p className="text-xl md:text-2xl mb-12 opacity-90 max-w-3xl mx-auto leading-relaxed">
              Join our vibrant community where mental health support meets innovation, 
              and every story matters in the journey toward wellness.
            </p>
          </div>

          <div className="animate-in slide-in-from-bottom-8 duration-1000 delay-500 flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group relative bg-gradient-to-r from-indigo-600 to-cyan-500 text-white px-10 py-5 rounded-full font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center space-x-3">
              <span>Start Your Journey</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="group bg-white/10 backdrop-blur-lg border border-white/20 text-white px-10 py-5 rounded-full font-semibold text-lg hover:bg-white/20 transition-all duration-300 flex items-center space-x-3">
              <Play className="w-6 h-6" />
              <span>Watch Our Story</span>
            </button>
          </div>

          {/* Stats Preview */}
          <div className="animate-in slide-in-from-bottom-8 duration-1000 delay-700 grid grid-cols-3 gap-8 mt-16 max-w-md mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-300">{memberCount}+</div>
              <div className="text-sm opacity-80">Members</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-300">{groupCount}</div>
              <div className="text-sm opacity-80">Groups</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-300">{eventCount}+</div>
              <div className="text-sm opacity-80">Events</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">MindCare</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine evidence-based practices with genuine human connection to create 
              transformative mental health experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className={`group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 ${
                  isVisible.features ? 'animate-in slide-in-from-bottom-4' : ''
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-cyan-100 rounded-xl flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section - Modern Split Layout */}
      <section id="mission" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className={`space-y-8 ${isVisible.mission ? 'animate-in slide-in-from-left-8' : ''}`}>
              <div>
                <div className="inline-block px-4 py-2 bg-gradient-to-r from-indigo-100 to-cyan-100 text-indigo-700 rounded-full text-sm font-semibold mb-4">
                  Our Mission
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  Transforming Lives Through 
                  <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent"> Connection</span>
                </h2>
              </div>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                We create a supportive ecosystem where individuals discover hope, build resilience, 
                and find their path to mental wellness through innovative programs and authentic community connections.
              </p>
              
              <div className="space-y-4">
                {['Compassionate Support', 'Evidence-Based Programs', 'Inclusive Community'].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <button className="bg-gradient-to-r from-indigo-600 to-cyan-500 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center space-x-2">
                <span>Learn More</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className={`relative ${isVisible.mission ? 'animate-in slide-in-from-right-8' : ''}`}>
              <div className="relative">
                <div className="w-full h-96 bg-gradient-to-br from-indigo-100 to-cyan-100 rounded-3xl"></div>
                  {/* <div
                    className="absolute inset-4 h-full w-full bg-gradient-to-br from-indigo-200/50 to-cyan-200/50 rounded-2xl backdrop-blur-sm"
                  ></div>   */}
                  <div className="absolute inset-4 h-full w-full rounded-2xl backdrop-blur-sm bg-cover bg-center" style={{ backgroundImage: "url('/mental-health-mission.jpg')" }} ></div>
              
                {/* Floating Stats Cards */}
                <div className="absolute -top-6 -right-6 bg-white p-6 rounded-2xl shadow-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">{memberCount}+</div>
                      <div className="text-gray-600 text-sm">Active Members</div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-xl flex items-center justify-center">
                      <Heart className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">98%</div>
                      <div className="text-gray-600 text-sm">Satisfaction Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Events Section */}
      <section id="events" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Upcoming <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">Events</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join our community events designed to foster connection, learning, and healing
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <div 
                key={event.id}
                className={`group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-2 ${
                  isVisible.events ? 'animate-in slide-in-from-bottom-4' : ''
                }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="h-48 bg-gradient-to-br from-indigo-400 to-cyan-400 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/20 backdrop-blur-lg text-white px-3 py-1 rounded-full text-sm font-medium">
                      {event.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4 flex items-center space-x-2 text-white">
                    <Users className="w-4 h-4" />
                    <span className="text-sm font-medium">{event.attendees}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2 text-indigo-600">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">{event.date}</span>
                    </div>
                    <span className="text-sm text-gray-500">{event.time}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    {event.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4">{event.location}</p>
                  
                  <button className="w-full bg-gradient-to-r from-indigo-600 to-cyan-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300">
                    Register Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Blog Section */}
      <section id="blog" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Latest <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">Insights</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expert perspectives on mental health, wellness, and community building
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog, index) => (
              <article 
                key={blog.id}
                className={`group bg-gray-50 hover:bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-2 ${
                  isVisible.blog ? 'animate-in slide-in-from-bottom-4' : ''
                }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="h-48 bg-gradient-to-br from-purple-400 to-pink-400 relative">
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/20 backdrop-blur-lg text-white px-3 py-1 rounded-full text-sm font-medium">
                      {blog.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3 text-sm text-gray-500">
                    <span>{blog.date}</span>
                    <span>{blog.readTime}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors line-clamp-2">
                    {blog.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">{blog.excerpt}</p>
                  
                  <button className="text-indigo-600 font-semibold hover:text-cyan-500 transition-colors flex items-center space-x-2">
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials with Modern Design */}

      <TestimonialsCarousel isVisible={isVisible} />


      {/* <section id="testimonials" className="py-24 bg-gradient-to-br from-indigo-50 to-cyan-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Community <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">Stories</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real experiences from our community members
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id}
                className={`bg-white/70 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                  isVisible.testimonials ? 'animate-in slide-in-from-bottom-4' : ''
                }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 text-lg mb-6 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-400 to-cyan-400 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Statistics Counter */}
      <section id="stats" className="py-24 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className={`${isVisible.stats ? 'animate-in slide-in-from-bottom-4' : ''}`}>
              <div className="text-5xl md:text-6xl font-bold mb-4">{memberCount}+</div>
              <div className="text-xl opacity-90">Community Members</div>
              <div className="text-sm opacity-70 mt-2">Growing every day</div>
            </div>
            <div className={`${isVisible.stats ? 'animate-in slide-in-from-bottom-4' : ''}`} style={{ animationDelay: '150ms' }}>
              <div className="text-5xl md:text-6xl font-bold mb-4">{groupCount}</div>
              <div className="text-xl opacity-90">Support Groups</div>
              <div className="text-sm opacity-70 mt-2">Weekly sessions</div>
            </div>
            <div className={`${isVisible.stats ? 'animate-in slide-in-from-bottom-4' : ''}`} style={{ animationDelay: '300ms' }}>
              <div className="text-5xl md:text-6xl font-bold mb-4">{eventCount}+</div>
              <div className="text-xl opacity-90">Events Hosted</div>
              <div className="text-sm opacity-70 mt-2">This year</div>
            </div>
            <div className={`${isVisible.stats ? 'animate-in slide-in-from-bottom-4' : ''}`} style={{ animationDelay: '450ms' }}>
              <div className="text-5xl md:text-6xl font-bold mb-4">98%</div>
              <div className="text-xl opacity-90">Success Rate</div>
              <div className="text-sm opacity-70 mt-2">Member satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Gallery */}
      <section id="gallery" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Community <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">Gallery</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Moments of connection, healing, and growth from our community events
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }, (_, index) => (
              <div 
                key={index}
                className={`group relative overflow-hidden rounded-2xl aspect-square bg-gradient-to-br ${
                  index % 4 === 0 ? 'from-indigo-400 to-purple-500' :
                  index % 4 === 1 ? 'from-cyan-400 to-blue-500' :
                  index % 4 === 2 ? 'from-purple-400 to-pink-500' :
                  'from-pink-400 to-rose-500'
                } hover:scale-105 transition-all duration-500 cursor-pointer ${
                  isVisible.gallery ? 'animate-in slide-in-from-bottom-4' : ''
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                    <Play className="w-6 h-6 text-white" />
                  </div>
                </div>
                
                {/* Gallery Labels */}
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="text-sm font-semibold">
                    {index % 4 === 0 ? 'Support Group Session' :
                     index % 4 === 1 ? 'Community Workshop' :
                     index % 4 === 2 ? 'Wellness Retreat' :
                     'Team Building Event'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Sections */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 space-y-16">
          {/* Support Groups CTA */}
          <div className="bg-gradient-to-br from-indigo-50 to-cyan-50 rounded-3xl p-12 text-center">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Join Our <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">Support Groups</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Connect with others who understand your journey. Our peer-led support groups provide 
                a safe space for sharing, learning, and growing together through evidence-based approaches.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="bg-gradient-to-r from-indigo-600 to-cyan-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>Explore Groups</span>
                </button>
                <button className="border-2 border-indigo-200 text-indigo-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-indigo-50 transition-all duration-300">
                  Learn More
                </button>
              </div>
            </div>
          </div>

          {/* Register CTA */}
          <div className="bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-3xl p-12 text-center text-white">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Begin Your Healing Journey?
              </h2>
              <p className="text-xl opacity-90 mb-8 leading-relaxed">
                Take the first step towards wellness and connection. Registration is simple, 
                confidential, and opens doors to our supportive community.
              </p>
              <button className="bg-white text-indigo-600 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center space-x-2 mx-auto">
                <span>Register Today</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Donate CTA */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-12 text-center">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Support Our <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">Mission</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Your contribution helps us provide free mental health support, resources, and 
                community programs to those who need them most. Every donation creates ripples of healing.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center space-x-2">
                  <Heart className="w-5 h-5" />
                  <span>Donate Now</span>
                </button>
                <button className="border-2 border-purple-200 text-purple-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-purple-50 transition-all duration-300">
                  Learn Impact
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Contact Section */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Get In <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">Touch</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're here to support you. Reach out with questions, concerns, or to learn more about our programs.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-4 group">
                  <div className="w-14 h-14 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Phone Support</h3>
                    <p className="text-gray-600 mb-2">Available 24/7 for crisis support</p>
                    <p className="text-lg font-semibold text-indigo-600">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="w-14 h-14 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Email</h3>
                    <p className="text-gray-600 mb-2">For general inquiries and support</p>
                    <p className="text-lg font-semibold text-indigo-600">hello@mindcare.org</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="w-14 h-14 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Visit Us</h3>
                    <p className="text-gray-600 mb-2">Main community center location</p>
                    <p className="text-lg font-semibold text-gray-700">123 Wellness Boulevard<br />Mental Health District<br />Healing City, HC 12345</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/70 backdrop-blur-lg border border-white/20 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Crisis Resources</h3>
                <p className="text-gray-600 mb-4">
                  If you're experiencing a mental health crisis, please reach out immediately:
                </p>
                <div className="space-y-2">
                  <p className="text-red-600 font-semibold">Crisis Hotline: 988</p>
                  <p className="text-blue-600 font-semibold">Text Crisis Line: Text HOME to 741741</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Send Us a Message</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-3">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 hover:bg-gray-100"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-3">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 hover:bg-gray-100"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-3">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 hover:bg-gray-100"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-3">Subject</label>
                  <select
                    id="subject"
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 hover:bg-gray-100"
                  >
                    <option>General Inquiry</option>
                    <option>Support Group Information</option>
                    <option>Crisis Support</option>
                    <option>Volunteer Opportunities</option>
                    <option>Partnership</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-3">Message</label>
                  <textarea
                    id="message"
                    rows="5"
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 hover:bg-gray-100 resize-none"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-indigo-600 to-cyan-500 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>Send Message</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Footer */}
      <footer className="bg-gray-900 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <Logo className="h-16 w-auto mb-16" />
              <p className="text-gray-300 text-lg mb-6 max-w-md leading-relaxed">
                Empowering individuals and families through compassionate mental health support, 
                community connection, and evidence-based healing resources.
              </p>
              <div className="flex space-x-4">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                  <a key={index} href="#" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-gradient-to-r hover:from-indigo-600 hover:to-cyan-500 transition-all duration-300 group">
                    <Icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xl font-bold mb-6">Quick Links</h4>
              <div className="space-y-4 text-gray-300">
                {['About Us', 'Support Groups', 'Events', 'Resources', 'Crisis Support'].map((link) => (
                  <a key={link} href="#" className="block hover:text-cyan-400 transition-colors duration-300">
                    {link}
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-xl font-bold mb-6">Stay Connected</h4>
              <p className="text-gray-300 mb-6">
                Subscribe for mental health resources, community updates, and wellness tips.
              </p>
              <div className="space-y-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all duration-300"
                />
                <button className="w-full bg-gradient-to-r from-indigo-600 to-cyan-500 text-white py-3 px-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-800 mt-16 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-gray-400 text-center md:text-left">
                © 2025 MindCare Community. All rights reserved.
              </div>
              <div className="flex space-x-6 text-gray-400 text-sm">
                <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-cyan-400 transition-colors">Accessibility</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="bg-gradient-to-r from-indigo-600 to-cyan-500 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl hover:scale-110 transition-all duration-300 animate-pulse">
          <Phone className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default Homepage;