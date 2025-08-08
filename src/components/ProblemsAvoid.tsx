import React from 'react';
import { XCircle, AlertTriangle } from 'lucide-react';

const ProblemsAvoid = () => {
  const problems = [
    "Lost data and missing records",
    "Broken sales pipelines",
    "Missing automation logic",
    "CSV import failures",
    "Business downtime",
    "Manual data cleanup",
    "Inconsistent field mapping",
    "Workflow reconstruction"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-full mb-4">
              <AlertTriangle className="w-5 h-5" />
              Problems You Avoid
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Stop Losing Data & Time
            </h2>
            <p className="text-xl text-gray-600">
              Traditional migration methods leave you with incomplete data and broken workflows
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {problems.map((problem, index) => (
              <div key={index} className="flex items-center space-x-3 p-4 rounded-lg border border-red-100 bg-red-50">
                <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                <span className="text-gray-700">{problem}</span>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Our Guarantee: Transparent Sync Logs, Zero Errors, Consultant-Free Execution
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every migration includes complete visibility, automated error correction, 
              and unlimited resyncs until your data is 100% accurate.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemsAvoid;