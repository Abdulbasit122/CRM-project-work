import React from 'react';
import { Check, Star } from 'lucide-react';

const Pricing = () => {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the plan that fits your migration needs
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Standard Plan */}
          <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-[#0A65CC] transition-colors">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Standard Plan</h3>
              <div className="text-4xl font-bold text-[#0A65CC] mb-2">$750</div>
              <p className="text-gray-600">Perfect for basic migrations</p>
            </div>

            <ul className="space-y-4 mb-8">
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-500" />
                <span>Contacts migration</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-500" />
                <span>Deals migration</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-500" />
                <span>Basic field mapping</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-500" />
                <span>Sync reporting</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-500" />
                <span>Email support</span>
              </li>
            </ul>

            <button className="w-full border-2 border-[#0A65CC] text-[#0A65CC] py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Get Started
            </button>
          </div>

          {/* Full Custom Plan */}
          <div className="bg-gradient-to-br from-[#0A65CC] to-blue-700 text-white rounded-2xl p-8 relative">
            <div className="absolute top-4 right-4">
              <div className="bg-white text-[#0A65CC] px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                <Star className="w-4 h-4" />
                Most Popular
              </div>
            </div>

            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-2">Full Custom Plan</h3>
              <div className="text-4xl font-bold mb-2">Starting at $2,000</div>
              <p className="text-blue-100">Complete migration solution</p>
            </div>

            <ul className="space-y-4 mb-8">
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <span>Everything in Standard</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <span>Automation rebuilds</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <span>Custom fields & properties</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <span>Unlimited resyncs</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <span>Workflow reconstruction</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <span>Priority support</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <span>Dedicated migration expert</span>
              </li>
            </ul>

            <button className="w-full bg-white text-[#0A65CC] py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Start Custom Migration
            </button>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Need a custom quote? Migration requirements vary by complexity.
          </p>
          <button className="text-[#0A65CC] font-semibold hover:underline">
            Schedule a consultation →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;