import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { notifications } from '../data/crmMockData';
import { Bell, AlertCircle, Info, Clock } from 'lucide-react';

const Notifications = () => {
  const getIcon = (type) => {
    switch (type) {
      case 'alert': return <AlertCircle size={20} className="text-red-600" />;
      case 'reminder': return <Clock size={20} className="text-orange-600" />;
      case 'info': return <Info size={20} className="text-blue-600" />;
      default: return <Bell size={20} className="text-gray-600" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'medium': return 'bg-orange-100 text-orange-700';
      case 'low': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-600 mt-1">Stay updated with important alerts and reminders</p>
        </div>
        <Button variant="outline">Mark All Read</Button>
      </div>

      <Card className="border-none shadow-md">
        <CardHeader>
          <CardTitle>All Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {notifications.map((notif) => (
              <div 
                key={notif.id} 
                className={`flex items-start space-x-4 p-4 rounded-lg border transition-colors ${
                  notif.isRead ? 'bg-white border-gray-200' : 'bg-blue-50 border-blue-200'
                }`}
              >
                <div className="flex-shrink-0 mt-1">
                  {getIcon(notif.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold text-gray-900">{notif.title}</h3>
                    <Badge className={getPriorityColor(notif.priority)}>
                      {notif.priority}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
                  <p className="text-xs text-gray-500 mt-2">{notif.createdAt}</p>
                </div>
                {!notif.isRead && (
                  <Button size="sm" variant="ghost">Mark Read</Button>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Notifications;