import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { toast } from '../../hooks/use-toast';
import { 
  User, Briefcase, Award, BookOpen, Settings, 
  LogOut, Save, Eye, Upload, Plus, Trash2, Edit
} from 'lucide-react';
import PersonalInfoEditor from '../../components/editors/PersonalInfoEditor';
import ProjectsEditor from '../../components/editors/ProjectsEditor';
import SkillsEditor from '../../components/editors/SkillsEditor';
import ExperienceEditor from '../../components/editors/ExperienceEditor';
import TestimonialsEditor from '../../components/editors/TestimonialsEditor';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminDashboard = () => {
  const [portfolioData, setPortfolioData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    loadPortfolioData();
  }, [navigate]);

  const loadPortfolioData = async () => {
    try {
      const response = await axios.get(`${API}/portfolio/`);
      setPortfolioData(response.data);
    } catch (error) {
      console.error('Error loading portfolio:', error);
      toast({
        title: "Error",
        description: "Failed to load portfolio data",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUsername');
    navigate('/admin/login');
  };

  const handlePreview = () => {
    window.open('/', '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-neutral-900">Portfolio Admin</h1>
              <p className="text-sm text-neutral-600">Manage your portfolio content</p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                onClick={handlePreview}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Eye className="w-4 h-4" />
                Preview Site
              </Button>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="flex items-center gap-2 text-red-600 border-red-300 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid grid-cols-5 gap-4 bg-transparent h-auto p-0">
            <TabsTrigger 
              value="personal" 
              className="data-[state=active]:bg-white data-[state=active]:shadow-sm border border-neutral-200 py-3"
            >
              <User className="w-4 h-4 mr-2" />
              Personal Info
            </TabsTrigger>
            <TabsTrigger 
              value="projects"
              className="data-[state=active]:bg-white data-[state=active]:shadow-sm border border-neutral-200 py-3"
            >
              <Briefcase className="w-4 h-4 mr-2" />
              Projects
            </TabsTrigger>
            <TabsTrigger 
              value="skills"
              className="data-[state=active]:bg-white data-[state=active]:shadow-sm border border-neutral-200 py-3"
            >
              <Award className="w-4 h-4 mr-2" />
              Skills & Experience
            </TabsTrigger>
            <TabsTrigger 
              value="testimonials"
              className="data-[state=active]:bg-white data-[state=active]:shadow-sm border border-neutral-200 py-3"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Testimonials
            </TabsTrigger>
            <TabsTrigger 
              value="settings"
              className="data-[state=active]:bg-white data-[state=active]:shadow-sm border border-neutral-200 py-3"
            >
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="personal" className="space-y-6">
            <PersonalInfoEditor data={portfolioData} onDataChange={setPortfolioData} />
          </TabsContent>

          <TabsContent value="projects" className="space-y-6">
            <ProjectsEditor data={portfolioData} onDataChange={setPortfolioData} />
          </TabsContent>

          <TabsContent value="skills" className="space-y-6">
            <SkillsEditor data={portfolioData} onDataChange={setPortfolioData} />
            <ExperienceEditor data={portfolioData} onDataChange={setPortfolioData} />
          </TabsContent>

          <TabsContent value="testimonials" className="space-y-6">
            <TestimonialsEditor data={portfolioData} onDataChange={setPortfolioData} />
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-bold text-neutral-900 mb-4">Settings</h3>
              <p className="text-neutral-600">Advanced settings and configurations coming soon...</p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;