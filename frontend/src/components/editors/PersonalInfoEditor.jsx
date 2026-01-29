import React, { useState } from 'react';
import axios from 'axios';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { toast } from '../../hooks/use-toast';
import { Save } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PersonalInfoEditor = ({ data, onDataChange }) => {
  const [formData, setFormData] = useState(data?.personal || {});
  const [saving, setSaving] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await axios.put(`${API}/portfolio/personal`, formData);
      onDataChange({ ...data, personal: formData });
      toast({
        title: "Success",
        description: "Personal information updated successfully"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save changes",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-neutral-900">Personal Information</h2>
        <Button onClick={handleSave} disabled={saving} className="bg-blue-600 hover:bg-blue-700">
          <Save className="w-4 h-4 mr-2" />
          {saving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            value={formData.name || ''}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Your full name"
          />
        </div>

        <div>
          <Label htmlFor="title">Professional Title</Label>
          <Input
            id="title"
            value={formData.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="e.g., Senior UX Designer"
          />
        </div>

        <div className="md:col-span-2">
          <Label htmlFor="tagline">Tagline</Label>
          <Input
            id="tagline"
            value={formData.tagline || ''}
            onChange={(e) => handleChange('tagline', e.target.value)}
            placeholder="A short, catchy tagline"
          />
        </div>

        <div className="md:col-span-2">
          <Label htmlFor="bio">Bio</Label>
          <Textarea
            id="bio"
            value={formData.bio || ''}
            onChange={(e) => handleChange('bio', e.target.value)}
            placeholder="Tell us about yourself..."
            rows={4}
          />
        </div>

        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={formData.email || ''}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="your@email.com"
          />
        </div>

        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            value={formData.phone || ''}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+1 234 567 8900"
          />
        </div>

        <div>
          <Label htmlFor="linkedin">LinkedIn Profile</Label>
          <Input
            id="linkedin"
            value={formData.linkedin || ''}
            onChange={(e) => handleChange('linkedin', e.target.value)}
            placeholder="LinkedIn username or URL"
          />
        </div>

        <div>
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            value={formData.location || ''}
            onChange={(e) => handleChange('location', e.target.value)}
            placeholder="City, Country"
          />
        </div>

        <div>
          <Label htmlFor="yearsExperience">Years of Experience</Label>
          <Input
            id="yearsExperience"
            value={formData.yearsExperience || ''}
            onChange={(e) => handleChange('yearsExperience', e.target.value)}
            placeholder="e.g., 10+"
          />
        </div>

        <div>
          <Label htmlFor="projectsCompleted">Projects Completed</Label>
          <Input
            id="projectsCompleted"
            value={formData.projectsCompleted || ''}
            onChange={(e) => handleChange('projectsCompleted', e.target.value)}
            placeholder="e.g., 100+"
          />
        </div>

        <div>
          <Label htmlFor="clientsSatisfied">Satisfied Clients</Label>
          <Input
            id="clientsSatisfied"
            value={formData.clientsSatisfied || ''}
            onChange={(e) => handleChange('clientsSatisfied', e.target.value)}
            placeholder="e.g., 50+"
          />
        </div>
      </div>
    </Card>
  );
};

export default PersonalInfoEditor;