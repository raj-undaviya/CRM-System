import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { techStack } from '../data/mockData';
import * as LucideIcons from 'lucide-react';
import { CheckCircle } from 'lucide-react';

const Technology = () => {
  const getIconComponent = (iconName) => {
    const pascalCase = iconName.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join('');
    return LucideIcons[pascalCase];
  };

  const techBenefits = [
    'Robust and secure backend with Django REST framework',
    'Modern, responsive UI built with ReactJS',
    'Flexible NoSQL database with MongoDB for scalability',
    'Token-based authentication ensuring data security',
    'RESTful API architecture for easy integration',
    'Cloud-ready deployment on AWS or Heroku',
    'Containerized deployment for consistency',
    'Real-time data synchronization'
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            <span className="text-blue-600">Technology</span> Stack
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Built with cutting-edge technologies to ensure performance, security, and scalability.
          </p>
        </div>
      </section>

      {/* Tech Stack Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Core Technologies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {techStack.map((tech) => {
              const IconComponent = getIconComponent(tech.icon);
              
              return (
                <Card 
                  key={tech.id} 
                  className="border-none shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <CardHeader>
                    <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                      {IconComponent && <IconComponent className="text-blue-600" size={32} />}
                    </div>
                    <div className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full mb-3">
                      {tech.category}
                    </div>
                    <CardTitle className="text-2xl text-gray-900">{tech.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed">{tech.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Architecture Diagram Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">System Architecture</h2>
          <Card className="border-none shadow-xl">
            <CardContent className="pt-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                {/* Frontend */}
                <div className="flex-1">
                  <Card className="bg-blue-50 border-2 border-blue-200">
                    <CardContent className="pt-6 text-center">
                      <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <LucideIcons.Layout className="text-white" size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Frontend</h3>
                      <p className="text-gray-700 font-medium mb-3">ReactJS</p>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li>• Responsive UI</li>
                        <li>• Real-time updates</li>
                        <li>• Interactive dashboards</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                {/* Arrow */}
                <div className="hidden md:block">
                  <LucideIcons.ArrowRight className="text-gray-400" size={48} />
                </div>
                <div className="md:hidden">
                  <LucideIcons.ArrowDown className="text-gray-400" size={48} />
                </div>

                {/* Backend */}
                <div className="flex-1">
                  <Card className="bg-green-50 border-2 border-green-200">
                    <CardContent className="pt-6 text-center">
                      <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <LucideIcons.Server className="text-white" size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Backend</h3>
                      <p className="text-gray-700 font-medium mb-3">Django REST API</p>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li>• RESTful endpoints</li>
                        <li>• Business logic</li>
                        <li>• Authentication</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                {/* Arrow */}
                <div className="hidden md:block">
                  <LucideIcons.ArrowRight className="text-gray-400" size={48} />
                </div>
                <div className="md:hidden">
                  <LucideIcons.ArrowDown className="text-gray-400" size={48} />
                </div>

                {/* Database */}
                <div className="flex-1">
                  <Card className="bg-purple-50 border-2 border-purple-200">
                    <CardContent className="pt-6 text-center">
                      <div className="w-16 h-16 bg-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <LucideIcons.Database className="text-white" size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Database</h3>
                      <p className="text-gray-700 font-medium mb-3">MongoDB</p>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li>• Document storage</li>
                        <li>• Flexible schema</li>
                        <li>• High performance</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Technical Benefits */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Technical Advantages</h2>
          <div className="max-w-4xl mx-auto">
            <Card className="border-none shadow-lg">
              <CardContent className="pt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {techBenefits.map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="text-blue-600 flex-shrink-0 mt-1" size={20} />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Technology;
