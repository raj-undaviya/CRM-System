import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import { developmentProcess } from '../data/mockData';
import { CheckCircle } from 'lucide-react';

const Process = () => {
  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Development <span className="text-blue-600">Process</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our structured approach ensures timely delivery, quality assurance, and alignment with your business objectives.
          </p>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Vertical Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200"></div>

            {/* Process Steps */}
            <div className="space-y-12">
              {developmentProcess.map((step, index) => (
                <div 
                  key={step.id}
                  className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Card */}
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300">
                      <CardContent className="pt-6">
                        <div className="flex items-center mb-4">
                          <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mr-4">
                            {step.id}
                          </div>
                          <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                        </div>
                        <p className="text-gray-600 leading-relaxed">{step.description}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Center Circle */}
                  <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-blue-600 rounded-full items-center justify-center z-10">
                    <CheckCircle className="text-white" size={32} />
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Process */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Why Choose Our Approach</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-none shadow-md">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="text-blue-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Structured Methodology</h3>
                <p className="text-gray-600">
                  Clear phases with defined deliverables and milestones for transparent progress tracking.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="text-blue-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality Assurance</h3>
                <p className="text-gray-600">
                  Rigorous testing at every stage ensures a bug-free, reliable system for your business.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="text-blue-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Ongoing Support</h3>
                <p className="text-gray-600">
                  Post-deployment support and maintenance to ensure smooth operations and continuous improvement.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Timeline Estimate */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-white">
        <div className="max-w-4xl mx-auto">
          <Card className="border-none shadow-xl bg-gradient-to-br from-blue-50 to-white">
            <CardContent className="pt-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Project Timeline</h2>
              <p className="text-gray-700 text-center mb-8">
                Typical development timeline for a complete CRM implementation
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">2-3</div>
                  <div className="text-sm text-gray-600">Weeks</div>
                  <div className="text-gray-900 font-medium mt-2">Planning & Design</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">8-12</div>
                  <div className="text-sm text-gray-600">Weeks</div>
                  <div className="text-gray-900 font-medium mt-2">Development</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">2-4</div>
                  <div className="text-sm text-gray-600">Weeks</div>
                  <div className="text-gray-900 font-medium mt-2">Testing & Deployment</div>
                </div>
              </div>
              <p className="text-sm text-gray-600 text-center mt-8">
                *Timeline may vary based on specific requirements and customization needs
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Process;
