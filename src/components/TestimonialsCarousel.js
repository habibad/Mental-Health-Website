import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const TestimonialsCarousel = ({ isVisible }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const testimonials = [
    {
      id: 1,
      name: "Sarah M.",
      role: "Community Member",
      text: "This community transformed my understanding of mental health. The support here is genuine and life-changing.",
      rating: 5
    },
    {
      id: 2,
      name: "David L.",
      role: "Support Group Leader",
      text: "Leading groups here has been incredibly fulfilling. Watching people heal and grow together is powerful.",
      rating: 5
    },
    {
      id: 3,
      name: "Maria R.",
      role: "Wellness Advocate",
      text: "The resources and community here provided exactly what I needed during my recovery journey.",
      rating: 5
    },
    {
      id: 4,
      name: "Jesim Rebeka",
      role: "Chairperson Community",
      text: "The resources and community here provided exactly what I needed during my recovery journey.",
      rating: 5
    },
    {
      id: 5,
      name: "Ahmed Hassan",
      role: "Peer Counselor",
      text: "Being part of this community has given me purpose and helped me help others on their healing journey.",
      rating: 5
    },
    {
      id: 6,
      name: "Lisa Chen",
      role: "Program Participant",
      text: "The holistic approach to mental health here has been transformative for my entire family.",
      rating: 5
    }
  ];

  const itemsPerSlide = 3;
  const totalSlides = Math.ceil(testimonials.length / itemsPerSlide);

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) {
        nextSlide();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, isAnimating]);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalSlides) % totalSlides);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const goToSlide = (index) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const getCurrentSlideTestimonials = () => {
    const startIndex = currentIndex * itemsPerSlide;
    return testimonials.slice(startIndex, startIndex + itemsPerSlide);
  };

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-indigo-50 to-cyan-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Community <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">Stories</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real experiences from our community members
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Carousel Content */}
          <div className="relative overflow-hidden">
            <div 
              className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-600 ease-in-out ${
                isAnimating ? 'transform' : ''
              }`}
              style={{
                transform: isAnimating ? 'translateX(-20px)' : 'translateX(0)',
                opacity: isAnimating ? 0.7 : 1
              }}
            >
              {getCurrentSlideTestimonials().map((testimonial, index) => (
                <div
                  key={`${testimonial.id}-${currentIndex}`}
                  className={`bg-white/70 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                    isVisible.testimonials ? 'animate-in slide-in-from-bottom-4' : ''
                  }`}
                  style={{ 
                    animationDelay: `${index * 150}ms`,
                    transform: isAnimating ? 'scale(0.95)' : 'scale(1)'
                  }}
                >
                  {/* Rating Stars */}
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                 
                  {/* Testimonial Text */}
                  <p className="text-gray-700 text-lg mb-6 italic leading-relaxed">
                    "{testimonial.text}"
                  </p>
                 
                  {/* Author Info */}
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

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            disabled={isAnimating}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white/80 backdrop-blur-lg border border-white/20 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700 group-hover:text-indigo-600" />
          </button>

          <button
            onClick={nextSlide}
            disabled={isAnimating}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white/80 backdrop-blur-lg border border-white/20 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            <ChevronRight className="w-6 h-6 text-gray-700 group-hover:text-indigo-600" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center space-x-3 mt-12">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              disabled={isAnimating}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
              } disabled:cursor-not-allowed`}
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="flex justify-center mt-8">
          <div className="w-64 h-1 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full transition-all duration-5000 ease-linear"
              style={{
                width: `${((currentIndex + 1) / totalSlides) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Auto-play Indicator */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500">
            Auto-advancing every 5 seconds • {currentIndex + 1} of {totalSlides}
          </p>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes slideInLeft {
          from {
            transform: translateX(-100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes slideOutRight {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 0;
          }
        }

        .slide-enter {
          animation: slideInLeft 0.6s ease-out forwards;
        }

        .slide-exit {
          animation: slideOutRight 0.6s ease-out forwards;
        }

        .duration-600 {
          transition-duration: 600ms;
        }

        .duration-5000 {
          transition-duration: 5000ms;
        }
      `}</style>
    </section>
  );
};

export default TestimonialsCarousel;