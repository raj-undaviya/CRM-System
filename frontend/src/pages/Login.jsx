import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Alert } from '../components/ui/alert';
import { Lock, Mail, AlertCircle } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      const result = login(formData.email, formData.password);
      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.message);
      }
      setIsLoading(false);
    }, 500);
  };

  const demoCredentials = [
    { role: 'Super Admin', email: 'superadmin@vapiplastics.com', password: 'admin123' },
    { role: 'Admin', email: 'admin@vapiplastics.com', password: 'admin123' },
    { role: 'Manager', email: 'manager@vapiplastics.com', password: 'manager123' },
    { role: 'Staff', email: 'john@vapiplastics.com', password: 'staff123' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side - Branding */}
        <div className="hidden lg:flex flex-col justify-center space-y-6">
          <div className="flex items-center space-x-3">
            <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-2xl">VP</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Vapi Plastics</h1>
              <p className="text-gray-600">CRM System</p>
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              Manage Your Business with Confidence
            </h2>
            <p className="text-gray-600 text-lg">
              Streamline sales, inventory, and customer relationships all in one place.
            </p>
          </div>
          
          {/* Demo Credentials */}
          <Card className="border-blue-200 bg-blue-50">
            <CardHeader>
              <CardTitle className="text-lg">Demo Credentials</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                {demoCredentials.map((cred, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-blue-200 last:border-0">
                    <span className="font-medium text-gray-700">{cred.role}:</span>
                    <div className="text-right">
                      <div className="text-gray-600">{cred.email}</div>
                      <div className="text-gray-500 text-xs">{cred.password}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex items-center justify-center">
          <Card className="w-full max-w-md border-none shadow-2xl">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-bold">Sign In</CardTitle>
              <p className="text-gray-600">Enter your credentials to access your account</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <Alert className="bg-red-50 border-red-200">
                    <AlertCircle className="h-4 w-4 text-red-600" />
                    <p className="text-red-600 text-sm ml-2">{error}</p>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="pl-10 h-11"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="pl-10 h-11"
                      required
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white"
                  disabled={isLoading}
                >
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </Button>
              </form>

              {/* Mobile Demo Credentials */}
              <div className="lg:hidden mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm font-medium text-gray-700 mb-3">Demo Credentials:</p>
                <div className="space-y-2 text-xs text-gray-600">
                  {demoCredentials.map((cred, index) => (
                    <div key={index} className="bg-gray-50 p-2 rounded">
                      <div className="font-medium">{cred.role}</div>
                      <div>{cred.email} / {cred.password}</div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Login;