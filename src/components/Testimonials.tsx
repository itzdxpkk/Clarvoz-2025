import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Founder, TechFlow",
      content: "Clarvoz helped transform my idea into a successful startup. Their technical team is exceptional and their support is unmatched.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "CEO, InnovateLab",
      content: "The team provides end-to-end support, from funding to execution. They truly understand what it takes to build a successful company.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Student Entrepreneur",
      content: "A great platform for students and innovators to bring their vision to life. The mentorship and resources are invaluable.",
      rating: 5
    },
    {
      name: "David Kim",
      role: "Founder, GreenTech Solutions",
      content: "Clarvoz doesn't just invest money, they invest in your success. Their strategic guidance helped us scale rapidly.",
      rating: 5
    },
    {
      name: "Lisa Thompson",
      role: "Co-founder, HealthTech Pro",
      content: "The incubation program exceeded our expectations. From technical development to market strategy, they covered everything.",
      rating: 5
    },
    {
      name: "James Wilson",
      role: "Founder, EduSmart",
      content: "Working with Clarvoz was a game-changer. They helped us refine our idea and provided the resources to make it reality.",
      rating: 5
    },
    {
      name: "Maria Garcia",
      role: "CEO, FinanceFlow",
      content: "The funding process was smooth and transparent. Their team understood our vision and helped us achieve our goals faster.",
      rating: 5
    },
    {
      name: "Robert Taylor",
      role: "Founder, AI Innovations",
      content: "Clarvoz has an incredible network and expertise. They connected us with the right people and opportunities.",
      rating: 5
    },
    {
      name: "Jennifer Lee",
      role: "Co-founder, SocialImpact",
      content: "Their commitment to innovation and social responsibility aligns perfectly with our values. Highly recommend!",
      rating: 5
    },
    {
      name: "Alex Brown",
      role: "Founder, CloudSystems",
      content: "From day one, Clarvoz believed in our vision. Their technical expertise and business acumen are world-class.",
      rating: 5
    },
    {
      name: "Rachel Davis",
      role: "CEO, MedTech Innovations",
      content: "The mentorship and guidance we received was invaluable. Clarvoz truly cares about the success of their portfolio companies.",
      rating: 5
    },
    {
      name: "Kevin Martinez",
      role: "Founder, RetailTech",
      content: "Clarvoz helped us navigate the complex startup landscape. Their experience and network opened doors we couldn't access alone.",
      rating: 5
    },
    {
      name: "Amanda White",
      role: "Co-founder, EcoSolutions",
      content: "The team at Clarvoz is passionate about innovation and sustainability. They helped us build a company that makes a difference.",
      rating: 5
    },
    {
      name: "Daniel Clark",
      role: "Founder, SportsTech",
      content: "Clarvoz provided not just funding, but strategic partnerships that accelerated our growth beyond our expectations.",
      rating: 5
    },
    {
      name: "Sophie Anderson",
      role: "CEO, FoodTech Innovations",
      content: "The comprehensive support from Clarvoz - technical, financial, and strategic - made all the difference in our success story.",
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-navy-900 mb-6">
            What People Say
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from the entrepreneurs and innovators who have transformed their ideas into successful businesses with our support.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="bg-gray-50 rounded-2xl p-8 sm:p-12 shadow-lg">
            <div className="flex justify-center mb-6">
              {renderStars(testimonials[currentIndex].rating)}
            </div>
            
            <blockquote className="text-xl sm:text-2xl text-gray-700 text-center mb-8 leading-relaxed font-light">
              "{testimonials[currentIndex].content}"
            </blockquote>
            
            <div className="text-center">
              <p className="text-lg font-semibold text-navy-900">
                {testimonials[currentIndex].name}
              </p>
              <p className="text-blue-600 font-medium">
                {testimonials[currentIndex].role}
              </p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white hover:bg-gray-50 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6 text-navy-600" />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white hover:bg-gray-50 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          >
            <ChevronRight className="w-6 h-6 text-navy-600" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-blue-600 scale-125' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;