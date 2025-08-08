import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Steve L.",
      role: "Agency Owner",
      quote: "Next migration took 10 minutes and was flawless",
      rating: 5,
      company: "Digital Marketing Agency"
    },
    {
      name: "Maria A.",
      role: "SaaS Operations",
      quote: "All custom fields transferred without issues",
      rating: 5,
      company: "SaaS Platform"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Trusted by CRM Migration Experts
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See what our customers say about their migration experience
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:bg-blue-50 transition-colors">
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <Quote className="w-8 h-8 text-[#0A65CC] mb-4" />
              
              <blockquote className="text-lg text-gray-700 mb-6 font-medium">
                "{testimonial.quote}"
              </blockquote>
              
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#0A65CC] rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div className="ml-4">
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-gray-500">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Join 500+ Successful Migrations
            </h3>
            <p className="text-gray-600 mb-4">
              From small businesses to enterprise companies, we've helped organizations seamlessly transition their CRM systems.
            </p>
            <button className="bg-[#0A65CC] text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Start Your Migration Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;