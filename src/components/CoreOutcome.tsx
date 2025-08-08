import React from 'react';
import { CheckCircle, Settings, Database, BarChart, RefreshCw, Users } from 'lucide-react';

const CoreOutcome = () => {
  const outcomes = [
    {
      icon: <Database className="w-6 h-6" />,
      text: "Full rebuild of your CRM in Go High Level"
    },
    {
      icon: <Settings className="w-6 h-6" />,
      text: "Accurate mapping of contacts, deals, properties, tasks, notes, and more"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      text: "Custom field creation"
    },
    {
      icon: <BarChart className="w-6 h-6" />,
      text: "Sync report access + error visibility"
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      text: "Fix & resync until 100% accurate"
    },
    {
      icon: <Users className="w-6 h-6" />,
      text: "Process guided by automation experts"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What You're Really Buying
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Not just data migration—complete CRM transformation with guaranteed results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {outcomes.map((outcome, index) => (
            <div key={index} className="flex items-start space-x-4 p-6 rounded-lg bg-gray-50 hover:bg-blue-50 transition-colors">
              <div className="text-[#0A65CC] mt-1">
                {outcome.icon}
              </div>
              <p className="text-lg text-gray-700 font-medium">
                {outcome.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreOutcome;