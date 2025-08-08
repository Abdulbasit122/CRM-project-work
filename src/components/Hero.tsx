import React from 'react';
import { Calendar, FileText } from 'lucide-react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-white to-blue-50 pt-16 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Move from <span className="text-[#0A65CC]">HubSpot</span> to{' '}
            <span className="text-[#0A65CC]">Go High Level</span> with every 
            workflow, field, and object fully intact
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
            This is not a basic data export. It's a <strong>full rebuild inside Go High Level</strong>. 
            No manual effort. No lost data. No disruption.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button className="bg-[#0A65CC] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-lg">
              <Calendar className="w-5 h-5" />
              Schedule a Demo
            </button>
            <button className="border-2 border-[#0A65CC] text-[#0A65CC] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Request a Free Audit
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-[#0A65CC] mb-2">$200M+</div>
                <div className="text-gray-600">Enterprise Migration Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#0A65CC] mb-2">100%</div>
                <div className="text-gray-600">Data Accuracy Guarantee</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#0A65CC] mb-2">0</div>
                <div className="text-gray-600">Downtime Required</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;