import React from 'react';
import { Users, Building, GitBranch, CheckSquare, Mail, Workflow, Settings, BarChart, AlertCircle } from 'lucide-react';

const FeatureOverview = () => {
  const features = [
    { icon: <Users className="w-6 h-6" />, name: "Contacts" },
    { icon: <Building className="w-6 h-6" />, name: "Deals" },
    { icon: <GitBranch className="w-6 h-6" />, name: "Pipelines" },
    { icon: <CheckSquare className="w-6 h-6" />, name: "Tasks" },
    { icon: <Mail className="w-6 h-6" />, name: "Notes & Emails" },
    { icon: <Workflow className="w-6 h-6" />, name: "Workflows" },
    { icon: <Settings className="w-6 h-6" />, name: "Custom Fields" },
    { icon: <BarChart className="w-6 h-6" />, name: "Full Sync Logs" },
    { icon: <AlertCircle className="w-6 h-6" />, name: "Error Correction" }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Complete Feature Coverage
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every aspect of your HubSpot CRM migrates seamlessly to Go High Level
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-xl text-center hover:shadow-lg transition-shadow">
              <div className="text-[#0A65CC] mb-3 flex justify-center">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-gray-900">{feature.name}</h3>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 shadow-sm">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Plus Advanced Migration Features
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart className="w-8 h-8 text-[#0A65CC]" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Real-Time Monitoring</h4>
                <p className="text-gray-600">Track every record as it migrates with detailed progress reports</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-8 h-8 text-[#0A65CC]" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Automatic Error Handling</h4>
                <p className="text-gray-600">Intelligent retry logic and error correction for perfect migrations</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Settings className="w-8 h-8 text-[#0A65CC]" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Custom Field Mapping</h4>
                <p className="text-gray-600">Preserve all custom properties and field relationships</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureOverview;