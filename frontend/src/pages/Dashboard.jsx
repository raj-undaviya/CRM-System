import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { dashboardStats, sales, leads, inventory, notifications } from '../data/crmMockData';
import {
  Users,
  Target,
  TrendingUp,
  Package,
  AlertCircle,
  ArrowRight,
  IndianRupee
} from 'lucide-react';

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Customers',
      value: dashboardStats.activeCustomers,
      total: dashboardStats.totalCustomers,
      icon: Users,
      color: 'bg-blue-100 text-blue-600',
      link: '/customers'
    },
    {
      title: 'Active Leads',
      value: dashboardStats.hotLeads,
      total: dashboardStats.totalLeads,
      icon: Target,
      color: 'bg-green-100 text-green-600',
      link: '/leads'
    },
    {
      title: 'Today Sales',
      value: `₹${(dashboardStats.todaySales / 1000).toFixed(1)}K`,
      total: `₹${(dashboardStats.monthSales / 1000).toFixed(1)}K this month`,
      icon: TrendingUp,
      color: 'bg-purple-100 text-purple-600',
      link: '/sales'
    },
    {
      title: 'Low Stock Items',
      value: dashboardStats.lowStockItems + dashboardStats.outOfStockItems,
      total: 'Needs attention',
      icon: AlertCircle,
      color: 'bg-red-100 text-red-600',
      link: '/inventory'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Link key={index} to={stat.link}>
              <Card className="border-none shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-1">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                      <Icon size={24} />
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{stat.total}</p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Sales */}
        <Card className="border-none shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Sales</CardTitle>
            <Link to="/sales" className="text-sm text-blue-600 hover:text-blue-700 flex items-center">
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sales.slice(0, 3).map((sale) => (
                <div key={sale.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{sale.customer}</div>
                    <div className="text-sm text-gray-500">{sale.invoiceNo} • {sale.date}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">₹{sale.total.toLocaleString()}</div>
                    <div className={`text-xs ${sale.paymentStatus === 'paid' ? 'text-green-600' : 'text-orange-600'}`}>
                      {sale.paymentStatus === 'paid' ? 'Paid' : 'Pending'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Hot Leads */}
        <Card className="border-none shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Hot Leads</CardTitle>
            <Link to="/leads" className="text-sm text-blue-600 hover:text-blue-700 flex items-center">
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {leads.filter(l => l.priority === 'high').map((lead) => (
                <div key={lead.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{lead.companyName}</div>
                    <div className="text-sm text-gray-500">{lead.contactPerson} • {lead.status}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">₹{(lead.expectedValue / 1000).toFixed(0)}K</div>
                    <div className="text-xs text-gray-500">Follow-up: {lead.nextFollowUp}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Low Stock Alerts */}
        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertCircle className="text-red-600 mr-2" size={20} />
              Stock Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {inventory.filter(item => item.status !== 'in_stock').map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{item.productName}</div>
                    <div className="text-sm text-gray-600">SKU: {item.sku}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-red-600">
                      {item.status === 'out_of_stock' ? 'Out of Stock' : 'Low Stock'}
                    </div>
                    <div className="text-xs text-gray-600">{item.currentStock}/{item.minStock}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Notifications */}
        <Card className="border-none shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Notifications</CardTitle>
            <Link to="/notifications" className="text-sm text-blue-600 hover:text-blue-700 flex items-center">
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {notifications.slice(0, 4).map((notif) => (
                <div key={notif.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg">
                  <div className={`w-2 h-2 rounded-full mt-2 ${notif.priority === 'high' ? 'bg-red-500' : notif.priority === 'medium' ? 'bg-orange-500' : 'bg-blue-500'}`}></div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 text-sm">{notif.title}</div>
                    <div className="text-xs text-gray-600 mt-1">{notif.message}</div>
                    <div className="text-xs text-gray-400 mt-1">{notif.createdAt}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;