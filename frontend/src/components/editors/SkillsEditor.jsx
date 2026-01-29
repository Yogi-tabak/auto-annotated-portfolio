import React, { useState } from 'react';
import axios from 'axios';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { toast } from '../../hooks/use-toast';
import { Save, Plus, Trash2 } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SkillsEditor = ({ data, onDataChange }) => {
  const [skills, setSkills] = useState(data?.skills || { categories: [] });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await axios.put(`${API}/portfolio/skills`, skills);
      onDataChange({ ...data, skills });
      toast({
        title: "Success",
        description: "Skills updated successfully"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save skills",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSkillChange = (catIndex, skillIndex, field, value) => {
    const updated = { ...skills };
    updated.categories[catIndex].items[skillIndex][field] = value;
    setSkills(updated);
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-neutral-900">Skills</h2>
        <Button onClick={handleSave} disabled={saving} className="bg-blue-600 hover:bg-blue-700">
          <Save className="w-4 h-4 mr-2" />
          {saving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      <div className="space-y-8">
        {skills.categories?.map((category, catIndex) => (
          <div key={catIndex} className="border rounded-lg p-4">
            <h3 className="text-lg font-bold text-neutral-900 mb-4">{category.name}</h3>
            <div className="space-y-3">
              {category.items?.map((skill, skillIndex) => (
                <div key={skillIndex} className="grid grid-cols-3 gap-4 items-center">
                  <Input
                    value={skill.name}
                    onChange={(e) => handleSkillChange(catIndex, skillIndex, 'name', e.target.value)}
                    placeholder="Skill name"
                  />
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={skill.level}
                    onChange={(e) => handleSkillChange(catIndex, skillIndex, 'level', parseInt(e.target.value))}
                    placeholder="Level (0-100)"
                  />
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-neutral-200 rounded-full">
                      <div 
                        className="h-full bg-blue-600 rounded-full" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-neutral-600">{skill.level}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default SkillsEditor;