import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { commissions } from '../data/crmMockData';
import { TrendingUp, Percent } from 'lucide-react';

const Commissions = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Commission Management</h1>
        <p className="text-gray-600 mt-1">Track and manage sales team commissions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Commissions</p>
                <p className="text-3xl font-bold text-gray-900">₹{commissions.reduce((sum, c) => sum + c.commissionAmount, 0).toLocaleString()}</p>
              </div>
              <Percent className="text-blue-600" size={32} />
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pending Payment</p>
                <p className="text-3xl font-bold text-orange-600">
                  ₹{commissions.filter(c => c.status === 'pending').reduce((sum, c) => sum + c.commissionAmount, 0).toLocaleString()}
                </p>
              </div>
              <TrendingUp className="text-orange-600" size={32} />
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md">
          <CardContent className="pt-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Average Rate</p>
              <p className="text-3xl font-bold text-gray-900">3%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-md">
        <CardHeader>
          <CardTitle>Commission Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Salesman</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Month</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Total Sales</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Rate</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Commission</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {commissions.map((comm) => (
                  <tr key={comm.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4 font-medium text-gray-900">{comm.salesman}</td>
                    <td className="py-4 px-4 text-gray-700">{comm.month}</td>
                    <td className="py-4 px-4 text-right font-semibold text-gray-900">₹{comm.totalSales.toLocaleString()}</td>
                    <td className="py-4 px-4 text-right text-gray-700">{comm.commissionRate}%</td>
                    <td className="py-4 px-4 text-right font-semibold text-green-600">₹{comm.commissionAmount.toLocaleString()}</td>
                    <td className="py-4 px-4">
                      <Badge className={comm.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}>
                        {comm.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-right">
                      {comm.status === 'pending' && (
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">Mark Paid</Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Commissions;
