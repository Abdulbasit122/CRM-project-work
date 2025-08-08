import React from 'react';
import { Award, Users, TrendingUp, Shield } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Built by CRM Migration Experts
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Founded by industry veterans with deep expertise in HubSpot and Go High Level platforms
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-[#0A65CC] rounded-full flex items-center justify-center text-white font-bold text-xl">
                NL
              </div>
              <div className="ml-4">
                <h3 className="text-2xl font-bold text-gray-900">Nando Luna</h3>
                <p className="text-[#0A65CC] font-semibold">HubSpot/GHL Expert</p>
              </div>
            </div>
            <p className="text-gray-600">
              Specializes in CRM optimization and automation workflows. 5+ years of experience 
              helping businesses maximize their CRM potential across HubSpot and Go High Level platforms.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-[#0A65CC] rounded-full flex items-center justify-center text-white font-bold text-xl">
                RL
              </div>
              <div className="ml-4">
                <h3 className="text-2xl font-bold text-gray-900">Rafael Lima</h3>
                <p className="text-[#0A65CC] font-semibold">Migration Engine Architect</p>
              </div>
            </div>
            <p className="text-gray-600">
              Built the core migration technology that powers CRM Migrate. Expert in API integrations, 
              data transformation, and building enterprise-grade migration systems.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Proven Track Record
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-[#0A65CC]" />
                </div>
                <div className="text-2xl font-bold text-gray-900">$200M+</div>
                <div className="text-gray-600">Enterprise Migration</div>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-[#0A65CC]" />
                </div>
                <div className="text-2xl font-bold text-gray-900">500+</div>
                <div className="text-gray-600">Successful Migrations</div>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-[#0A65CC]" />
                </div>
                <div className="text-2xl font-bold text-gray-900">100%</div>
                <div className="text-gray-600">Data Accuracy</div>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-[#0A65CC]" />
                </div>
                <div className="text-2xl font-bold text-gray-900">0</div>
                <div className="text-gray-600">Security Incidents</div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h4 className="text-xl font-bold text-gray-900 mb-2">
              Enterprise-Grade Security & Compliance
            </h4>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our migration platform follows industry best practices for data security, 
              with SOC 2 compliance and enterprise-grade encryption for all data transfers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;