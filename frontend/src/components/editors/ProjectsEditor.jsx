import React, { useState } from 'react';
import axios from 'axios';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { toast } from '../../hooks/use-toast';
import { Save, Plus, Trash2, Upload } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ProjectsEditor = ({ data, onDataChange }) => {
  const [projects, setProjects] = useState(data?.featuredProjects || []);
  const [selectedProject, setSelectedProject] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleSelectProject = (project) => {
    setSelectedProject({ ...project });
  };

  const handleProjectChange = (field, value) => {
    setSelectedProject(prev => ({ ...prev, [field]: value }));
  };

  const handleNestedChange = (parent, field, value) => {
    setSelectedProject(prev => ({
      ...prev,
      [parent]: { ...prev[parent], [field]: value }
    }));
  };

  const handleSaveProject = async () => {
    setSaving(true);
    try {
      await axios.put(`${API}/portfolio/projects/${selectedProject.slug}`, selectedProject);
      const updatedProjects = projects.map(p => 
        p.slug === selectedProject.slug ? selectedProject : p
      );
      setProjects(updatedProjects);
      onDataChange({ ...data, featuredProjects: updatedProjects });
      toast({
        title: "Success",
        description: "Project updated successfully"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save project",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e, field) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post(`${API}/portfolio/upload-image`, formData);
      const imageUrl = `${BACKEND_URL}${response.data.url}`;
      handleProjectChange(field, imageUrl);
      toast({
        title: "Success",
        description: "Image uploaded successfully"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to upload image",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-2xl font-bold text-neutral-900 mb-6">Projects</h2>
        
        {/* Project List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {projects.map((project) => (
            <Card
              key={project.id}
              className={`p-4 cursor-pointer transition-all ${
                selectedProject?.id === project.id
                  ? 'ring-2 ring-blue-600 bg-blue-50'
                  : 'hover:shadow-md'
              }`}
              onClick={() => handleSelectProject(project)}
            >
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full h-32 object-cover rounded mb-3"
              />
              <h3 className="font-bold text-sm text-neutral-900">{project.title}</h3>
              <p className="text-xs text-neutral-600">{project.category}</p>
            </Card>
          ))}
        </div>

        {/* Selected Project Editor */}
        {selectedProject && (
          <div className="border-t pt-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-neutral-900">Edit Project</h3>
              <Button onClick={handleSaveProject} disabled={saving} className="bg-blue-600 hover:bg-blue-700">
                <Save className="w-4 h-4 mr-2" />
                {saving ? 'Saving...' : 'Save Project'}
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label>Title</Label>
                <Input
                  value={selectedProject.title}
                  onChange={(e) => handleProjectChange('title', e.target.value)}
                />
              </div>

              <div>
                <Label>Subtitle</Label>
                <Input
                  value={selectedProject.subtitle}
                  onChange={(e) => handleProjectChange('subtitle', e.target.value)}
                />
              </div>

              <div>
                <Label>Category</Label>
                <Input
                  value={selectedProject.category}
                  onChange={(e) => handleProjectChange('category', e.target.value)}
                />
              </div>

              <div>
                <Label>Client</Label>
                <Input
                  value={selectedProject.client}
                  onChange={(e) => handleProjectChange('client', e.target.value)}
                />
              </div>

              <div className="md:col-span-2">
                <Label>Thumbnail Image URL</Label>
                <div className="flex gap-2">
                  <Input
                    value={selectedProject.thumbnail}
                    onChange={(e) => handleProjectChange('thumbnail', e.target.value)}
                  />
                  <Button variant="outline" onClick={() => document.getElementById('thumbnail-upload').click()}>
                    <Upload className="w-4 h-4" />
                  </Button>
                  <input
                    id="thumbnail-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImageUpload(e, 'thumbnail')}
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <Label>Challenge</Label>
                <Textarea
                  value={selectedProject.overview?.challenge || ''}
                  onChange={(e) => handleNestedChange('overview', 'challenge', e.target.value)}
                  rows={3}
                />
              </div>

              <div className="md:col-span-2">
                <Label>Solution</Label>
                <Textarea
                  value={selectedProject.overview?.solution || ''}
                  onChange={(e) => handleNestedChange('overview', 'solution', e.target.value)}
                  rows={3}
                />
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default ProjectsEditor;