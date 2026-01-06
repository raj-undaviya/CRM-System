import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { CheckCircle, ArrowRight, AlertCircle } from 'lucide-react';
import { benefits } from '../data/mockData';
import * as LucideIcons from 'lucide-react';

const About = () => {
  const problems = [
    'Manual data entry leading to errors and inefficiency',
    'Lack of real-time visibility into sales and inventory',
    'Difficulty tracking customer interactions and follow-ups',
    'Poor coordination between sales, marketing, and operations teams',
    'Time-consuming report generation and analysis',
    'Inability to scale operations effectively'
  ];

  const solutions = [
    'Automated data capture and processing',
    'Real-time dashboards with live updates',
    'Centralized customer database with activity tracking',
    'Integrated platform for seamless team collaboration',
    'Instant reports with visual analytics',
    'Flexible architecture that grows with your business'
  ];

  const getIconComponent = (iconName) => {
    const pascalCase = iconName.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join('');
    return LucideIcons[pascalCase];
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            About Our <span className="text-blue-600">CRM Solution</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Built specifically for the plastics and manufacturing industry, our CRM streamlines operations 
            and empowers businesses to achieve sustainable growth.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Overview</h2>
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                Our CRM system is a comprehensive business management platform developed by <strong>BINARY INFOTECH</strong> using 
                cutting-edge technologies: <strong>Django REST API</strong> for backend, <strong>ReactJS</strong> for frontend, 
                and <strong>MongoDB</strong> for flexible data storage.
              </p>
              <p>
                Designed specifically for Vapi Plastics and the broader manufacturing sector, this solution addresses 
                the unique challenges faced by production-focused businesses in managing sales, inventory, customer 
                relationships, and team productivity.
              </p>
              <p>
                Unlike generic CRM solutions, our platform is tailored to manufacturing workflows, with features 
                like inventory tracking with stock alerts, commission management for sales teams, project-based 
                order management, and comprehensive reporting tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Problems & Solutions */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Challenges We Solve</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Problems */}
            <Card className="border-none shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mr-4">
                    <AlertCircle className="text-red-600" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Common Problems</h3>
                </div>
                <ul className="space-y-4">
                  {problems.map((problem, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{problem}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Solutions */}
            <Card className="border-none shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                    <CheckCircle className="text-green-600" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Our Solutions</h3>
                </div>
                <ul className="space-y-4">
                  {solutions.map((solution, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                      <span className="text-gray-700">{solution}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Key Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit) => {
              const IconComponent = getIconComponent(benefit.icon);
              
              return (
                <Card 
                  key={benefit.id} 
                  className="border-none shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <CardContent className="pt-6">
                    <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                      {IconComponent && <IconComponent className="text-blue-600" size={28} />}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Experience the Difference
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            See how our CRM can solve your business challenges and drive operational excellence.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg">
              Schedule a Demo
              <ArrowRight size={20} className="ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
