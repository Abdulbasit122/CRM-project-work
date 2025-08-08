import React from 'react';
import { Database, Workflow, MapPin, Activity, RefreshCw, Clock, TrendingUp } from 'lucide-react';

const CoreBenefits = () => {
  const benefits = [
    {
      icon: <Database className="w-8 h-8" />,
      title: "Full CRM Conversion",
      description: "Migrate all objects including tasks and custom fields",
      feature: "Complete Data Transfer"
    },
    {
      icon: <Workflow className="w-8 h-8" />,
      title: "Workflow Sync",
      description: "Preserve every automation flow",
      feature: "Zero Logic Loss"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Field/Object Mapping",
      description: "Custom properties land correctly",
      feature: "Perfect Mapping"
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Real-Time Sync Reporting",
      description: "Complete visibility into migration progress",
      feature: "Live Dashboard"
    },
    {
      icon: <RefreshCw className="w-8 h-8" />,
      title: "Resync and Fix Tool",
      description: "Automatic error correction and retry",
      feature: "Self-Healing Migration"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Zero Downtime",
      description: "Keep working while we migrate",
      feature: "Business Continuity"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Proven at Scale",
      description: "$200M migration completed in 2025",
      feature: "Enterprise Tested"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why CRM Migrate Is Different
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Purpose-built for complete HubSpot to Go High Level migrations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <div className="text-[#0A65CC] mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {benefit.description}
              </p>
              <div className="inline-block bg-blue-100 text-[#0A65CC] px-3 py-1 rounded-full text-sm font-medium">
                {benefit.feature}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreBenefits;