import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, BarChart3, Users, Package, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { dashboardStats } from '../data/mockData';
import * as LucideIcons from 'lucide-react';

const Home = () => {
  const highlights = [
    { label: 'Fast', description: 'Lightning-fast performance' },
    { label: 'Secure', description: 'Enterprise-grade security' },
    { label: 'Scalable', description: 'Grows with your business' },
    { label: 'Custom-Built', description: 'Tailored to your needs' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
              <CheckCircle size={16} className="mr-2" />
              Enterprise-Grade CRM Solution
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              All-in-One CRM Solution for{' '}
              <span className="text-blue-600">Plastics & Manufacturing</span> Businesses
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Automate sales, inventory, and customer management with our custom-built CRM platform. 
              Designed specifically for manufacturing excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
                  Request Demo
                  <ArrowRight size={20} className="ml-2" />
                </Button>
              </Link>
              <Link to="/features">
                <Button size="lg" variant="outline" className="border-2 border-gray-300 px-8 py-6 text-lg hover:border-blue-600 hover:text-blue-600">
                  Explore Features
                </Button>
              </Link>
            </div>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
            {highlights.map((item, index) => (
              <Card key={index} className="border-none shadow-md hover:shadow-lg transition-all duration-300">
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <CheckCircle className="text-blue-600" size={24} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{item.label}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Dashboard Insights</h2>
            <p className="text-xl text-gray-600">Real-time analytics and KPIs at your fingertips</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {dashboardStats.map((stat, index) => {
              const IconComponent = LucideIcons[stat.icon.split('-').map((word, i) => 
                i === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word.charAt(0).toUpperCase() + word.slice(1)
              ).join('')];
              
              return (
                <Card key={index} className="border-none shadow-md hover:shadow-xl transition-all duration-300">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        {IconComponent && <IconComponent className="text-blue-600" size={24} />}
                      </div>
                      <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                        {stat.change}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Dashboard Mockup */}
          <Card className="border-none shadow-2xl overflow-hidden">
            <div className="bg-gray-900 p-4 flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-gray-50 p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="col-span-2 border-none shadow-md">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-semibold text-gray-900">Sales Performance</h3>
                      <TrendingUp className="text-green-600" size={20} />
                    </div>
                    <div className="space-y-4">
                      {[85, 70, 90, 65, 75].map((height, i) => (
                        <div key={i} className="flex items-center space-x-3">
                          <span className="text-sm text-gray-600 w-16">Week {i + 1}</span>
                          <div className="flex-1 bg-gray-200 rounded-full h-8 overflow-hidden">
                            <div 
                              className="bg-blue-600 h-full rounded-full transition-all duration-1000"
                              style={{ width: `${height}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-gray-900 w-12">{height}%</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                <div className="space-y-6">
                  <Card className="border-none shadow-md">
                    <CardContent className="pt-6">
                      <Users className="text-blue-600 mb-3" size={32} />
                      <p className="text-sm text-gray-600 mb-1">Active Customers</p>
                      <p className="text-2xl font-bold text-gray-900">1,247</p>
                    </CardContent>
                  </Card>
                  <Card className="border-none shadow-md">
                    <CardContent className="pt-6">
                      <Package className="text-blue-600 mb-3" size={32} />
                      <p className="text-sm text-gray-600 mb-1">Inventory Items</p>
                      <p className="text-2xl font-bold text-gray-900">3,456</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join leading manufacturing companies using our CRM to drive growth and efficiency.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg">
                Get Started Today
                <ArrowRight size={20} className="ml-2" />
              </Button>
            </Link>
            <Link to="/features">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-blue-700 px-8 py-6 text-lg">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
