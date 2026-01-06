import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { projects } from '../data/crmMockData';
import { FolderKanban, CheckCircle, Clock } from 'lucide-react';

const Projects = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Projects & Custom Orders</h1>
        <p className="text-gray-600 mt-1">Track project milestones and deliveries</p>
      </div>

      <div className="space-y-6">
        {projects.map((project) => {
          const completedMilestones = project.milestones.filter(m => m.status === 'completed').length;
          const progress = (completedMilestones / project.milestones.length) * 100;
          
          return (
            <Card key={project.id} className="border-none shadow-md">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl">{project.projectName}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">{project.customer}</p>
                  </div>
                  <Badge className={`${
                    project.status === 'completed' ? 'bg-green-100 text-green-700' :
                    project.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {project.status.replace('_', ' ')}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Total Value</p>
                    <p className="font-semibold text-lg text-gray-900">₹{project.totalValue.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Advance Paid</p>
                    <p className="font-semibold text-lg text-gray-900">₹{project.advancePaid.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Expected Delivery</p>
                    <p className="font-semibold text-lg text-gray-900">{project.expectedDelivery}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Progress</p>
                    <p className="font-semibold text-lg text-gray-900">{progress.toFixed(0)}%</p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-gray-700">Milestones</p>
                    <p className="text-sm text-gray-600">{completedMilestones}/{project.milestones.length} completed</p>
                  </div>
                  <Progress value={progress} className="mb-4" />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {project.milestones.map((milestone, idx) => (
                      <div key={idx} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          milestone.status === 'completed' ? 'bg-green-100' :
                          milestone.status === 'in_progress' ? 'bg-blue-100' :
                          'bg-gray-200'
                        }`}>
                          {milestone.status === 'completed' ? (
                            <CheckCircle className="text-green-600" size={16} />
                          ) : (
                            <Clock className="text-gray-600" size={16} />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{milestone.name}</p>
                          {milestone.date && (
                            <p className="text-xs text-gray-600">{milestone.date}</p>
                          )}
                        </div>
                        <Badge variant="outline" className="capitalize text-xs">
                          {milestone.status.replace('_', ' ')}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Projects;