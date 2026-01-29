import React, { useState } from 'react';
import axios from 'axios';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { toast } from '../../hooks/use-toast';
import { Save, Plus, Trash2 } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ExperienceEditor = ({ data, onDataChange }) => {
  const [experience, setExperience] = useState(data?.experience || []);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await axios.put(`${API}/portfolio/experience`, experience);
      onDataChange({ ...data, experience });
      toast({
        title: "Success",
        description: "Experience updated successfully"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save experience",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (index, field, value) => {
    const updated = [...experience];
    updated[index][field] = value;
    setExperience(updated);
  };

  const handleAchievementChange = (expIndex, achIndex, value) => {
    const updated = [...experience];
    updated[expIndex].achievements[achIndex] = value;
    setExperience(updated);
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-neutral-900">Experience</h2>
        <Button onClick={handleSave} disabled={saving} className="bg-blue-600 hover:bg-blue-700">
          <Save className="w-4 h-4 mr-2" />
          {saving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      <div className="space-y-6">
        {experience.map((exp, index) => (
          <div key={index} className="border rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <Label>Company</Label>
                <Input
                  value={exp.company}
                  onChange={(e) => handleChange(index, 'company', e.target.value)}
                />
              </div>
              <div>
                <Label>Role</Label>
                <Input
                  value={exp.role}
                  onChange={(e) => handleChange(index, 'role', e.target.value)}
                />
              </div>
              <div>
                <Label>Period</Label>
                <Input
                  value={exp.period}
                  onChange={(e) => handleChange(index, 'period', e.target.value)}
                  placeholder="e.g., Jan 2020 - Present"
                />
              </div>
              <div>
                <Label>Duration</Label>
                <Input
                  value={exp.duration}
                  onChange={(e) => handleChange(index, 'duration', e.target.value)}
                  placeholder="e.g., 3 years"
                />
              </div>
            </div>
            <div className="mb-4">
              <Label>Description</Label>
              <Textarea
                value={exp.description}
                onChange={(e) => handleChange(index, 'description', e.target.value)}
                rows={2}
              />
            </div>
            <div>
              <Label>Achievements</Label>
              {exp.achievements?.map((achievement, achIndex) => (
                <Input
                  key={achIndex}
                  value={achievement}
                  onChange={(e) => handleAchievementChange(index, achIndex, e.target.value)}
                  className="mb-2"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ExperienceEditor;