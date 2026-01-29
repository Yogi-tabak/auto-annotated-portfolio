import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Alert } from '../../components/ui/alert';
import { Lock, User } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isSetup, setIsSetup] = useState(false);
  const [setupMode, setSetupMode] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    checkSetup();
  }, []);

  const checkSetup = async () => {
    try {
      const response = await axios.get(`${API}/admin/check-setup`);
      setIsSetup(response.data.setupComplete);
      if (!response.data.setupComplete) {
        setSetupMode(true);
      }
    } catch (err) {
      console.error('Error checking setup:', err);
    }
  };

  const handleSetup = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await axios.post(`${API}/admin/setup`, null, {
        params: { username, password }
      });
      setSetupMode(false);
      setIsSetup(true);
      setError('');
      // Auto-login after setup
      handleLogin(e);
    } catch (err) {
      setError(err.response?.data?.detail || 'Setup failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post(
        `${API}/admin/login`,
        {},
        {
          auth: {
            username: username,
            password: password
          }
        }
      );

      // Store token
      localStorage.setItem('adminToken', response.data.access_token);
      localStorage.setItem('adminUsername', username);

      // Redirect to dashboard
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">
            {setupMode ? 'Admin Setup' : 'Admin Login'}
          </h1>
          <p className="text-neutral-600">
            {setupMode
              ? 'Create your admin account to get started'
              : 'Enter your credentials to access the dashboard'}
          </p>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-6">
            {error}
          </Alert>
        )}

        <form onSubmit={setupMode ? handleSetup : handleLogin} className="space-y-6">
          <div>
            <Label htmlFor="username" className="text-sm font-medium text-neutral-700">
              Username
            </Label>
            <div className="relative mt-2">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="pl-10"
                placeholder="Enter username"
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="password" className="text-sm font-medium text-neutral-700">
              Password
            </Label>
            <div className="relative mt-2">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10"
                placeholder="Enter password"
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg"
            disabled={loading}
          >
            {loading ? 'Please wait...' : setupMode ? 'Create Admin Account' : 'Login to Dashboard'}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-neutral-600">
          {setupMode ? (
            <p>This is your first time setup. Choose a secure password.</p>
          ) : (
            <p>Manage your portfolio content and settings</p>
          )}
        </div>
      </Card>
    </div>
  );
};

export default AdminLogin;