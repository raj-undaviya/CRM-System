import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { BarChart3, TrendingUp, Users, Package } from 'lucide-react';

const Reports = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics & Reports</h1>
        <p className="text-gray-600 mt-1">Business insights and performance metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-none shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Monthly Revenue</p>
                <p className="text-2xl font-bold text-gray-900">₹2.05L</p>
                <p className="text-xs text-green-600 mt-1">+12.5% from last month</p>
              </div>
              <TrendingUp className="text-blue-600" size={32} />
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Customers</p>
                <p className="text-2xl font-bold text-gray-900">3</p>
                <p className="text-xs text-gray-500 mt-1">2 active</p>
              </div>
              <Users className="text-green-600" size={32} />
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Sales Orders</p>
                <p className="text-2xl font-bold text-gray-900">2</p>
                <p className="text-xs text-gray-500 mt-1">This month</p>
              </div>
              <BarChart3 className="text-purple-600" size={32} />
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Inventory Value</p>
                <p className="text-2xl font-bold text-gray-900">₹3.2L</p>
                <p className="text-xs text-gray-500 mt-1">4 products</p>
              </div>
              <Package className="text-orange-600" size={32} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-md">
        <CardHeader>
          <CardTitle>Sales Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-end justify-around space-x-4 px-4">
            {[65, 78, 90, 73, 85, 92, 88].map((height, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center">
                <div className="w-full bg-blue-600 rounded-t-lg transition-all duration-500 hover:bg-blue-700" style={{ height: `${height}%` }}></div>
                <p className="text-xs text-gray-600 mt-2">Week {idx + 1}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;