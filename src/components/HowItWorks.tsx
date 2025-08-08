import React from 'react';
import { Link2, MousePointer, Play, ArrowRight } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <Link2 className="w-8 h-8" />,
      title: "Connect HubSpot and Go High Level",
      description: "Secure API connections to both platforms with read/write permissions",
      detail: "One-click authentication with enterprise-grade security"
    },
    {
      icon: <MousePointer className="w-8 h-8" />,
      title: "Select what to migrate",
      description: "Choose specific objects, fields, and workflows to transfer",
      detail: "Granular control over every aspect of your migration"
    },
    {
      icon: <Play className="w-8 h-8" />,
      title: "System executes and reports progress",
      description: "Real-time dashboard shows migration status and handles any issues",
      detail: "Complete transparency with detailed sync logs and error reporting"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Simple 3-step process that handles all the complexity behind the scenes
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex items-start space-x-8 pb-12">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#0A65CC] rounded-full flex items-center justify-center text-white">
                    {step.icon}
                  </div>
                  <div className="text-center mt-2">
                    <span className="text-sm font-bold text-[#0A65CC]">Step {index + 1}</span>
                  </div>
                </div>
                
                <div className="flex-1 bg-white rounded-xl p-8 shadow-sm">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-lg text-gray-600 mb-3">
                    {step.description}
                  </p>
                  <p className="text-[#0A65CC] font-medium">
                    {step.detail}
                  </p>
                </div>
              </div>
              
              {index < steps.length - 1 && (
                <div className="absolute left-8 top-20 w-0.5 h-12 bg-gray-200"></div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-[#0A65CC] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2 mx-auto">
            Start Your Migration <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;