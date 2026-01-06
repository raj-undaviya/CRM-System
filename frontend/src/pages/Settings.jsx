import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Settings as SettingsIcon, Users, Bell, Lock } from 'lucide-react';

const Settings = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">System Settings</h1>
        <p className="text-gray-600 mt-1">Configure system preferences and manage users</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Company Settings */}
        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center">
              <SettingsIcon size={20} className="mr-2" />
              Company Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Company Name</Label>
              <Input defaultValue="Vapi Plastics" />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input defaultValue="info@vapiplastics.com" />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input defaultValue="+91 98765 43210" />
            </div>
            <div className="space-y-2">
              <Label>Address</Label>
              <Input defaultValue="Vapi, Gujarat, India" />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">Save Changes</Button>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Bell size={20} className="mr-2" />
              Notification Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Low Stock Alerts</p>
                <p className="text-sm text-gray-600">Get notified when inventory is low</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Lead Follow-up Reminders</p>
                <p className="text-sm text-gray-600">Daily reminders for pending follow-ups</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Payment Notifications</p>
                <p className="text-sm text-gray-600">Updates on payment status</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4" />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">Save Preferences</Button>
          </CardContent>
        </Card>
      </div>

      {/* User Management */}
      <Card className="border-none shadow-md">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center">
              <Users size={20} className="mr-2" />
              User Management
            </CardTitle>
            <Button className="bg-blue-600 hover:bg-blue-700">Add New User</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Role</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-4 font-medium text-gray-900">Super Admin</td>
                  <td className="py-4 px-4 text-gray-700">superadmin@vapiplastics.com</td>
                  <td className="py-4 px-4 text-gray-700">Super Admin</td>
                  <td className="py-4 px-4 text-right">
                    <Button size="sm" variant="ghost">Edit</Button>
                  </td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-4 font-medium text-gray-900">Admin User</td>
                  <td className="py-4 px-4 text-gray-700">admin@vapiplastics.com</td>
                  <td className="py-4 px-4 text-gray-700">Admin</td>
                  <td className="py-4 px-4 text-right">
                    <Button size="sm" variant="ghost">Edit</Button>
                  </td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-4 font-medium text-gray-900">Manager User</td>
                  <td className="py-4 px-4 text-gray-700">manager@vapiplastics.com</td>
                  <td className="py-4 px-4 text-gray-700">Manager</td>
                  <td className="py-4 px-4 text-right">
                    <Button size="sm" variant="ghost">Edit</Button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;