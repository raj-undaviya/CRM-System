import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { staffReports } from '../data/crmMockData';
import { ClipboardList, Calendar } from 'lucide-react';

const StaffReports = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Staff Daily Reports</h1>
        <p className="text-gray-600 mt-1">Track daily activities and productivity</p>
      </div>

      <div className="space-y-6">
        {staffReports.map((report) => (
          <Card key={report.id} className="border-none shadow-md">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{report.staff}</CardTitle>
                  <div className="flex items-center space-x-2 mt-2 text-sm text-gray-600">
                    <Calendar size={14} />
                    <span>{report.date}</span>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-700">Submitted</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-3">Daily Activities</p>
                <div className="space-y-2">
                  {report.activities.map((activity, idx) => (
                    <div key={idx} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-16 flex-shrink-0">
                        <span className="text-sm font-medium text-gray-900">{activity.time}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">{activity.activity}</p>
                      </div>
                      <Badge variant="outline" className="text-xs capitalize">
                        {activity.type}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm font-medium text-gray-700 mb-2">Summary</p>
                <p className="text-sm text-gray-600">{report.summary}</p>
                <p className="text-xs text-gray-500 mt-2">Submitted at: {report.submittedAt}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default StaffReports;