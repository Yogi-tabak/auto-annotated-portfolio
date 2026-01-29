import React, { useState } from 'react';
import axios from 'axios';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { toast } from '../../hooks/use-toast';
import { Save, Plus, Trash2 } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const TestimonialsEditor = ({ data, onDataChange }) => {
  const [testimonials, setTestimonials] = useState(data?.testimonials || []);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await axios.put(`${API}/portfolio/testimonials`, testimonials);
      onDataChange({ ...data, testimonials });
      toast({
        title: "Success",
        description: "Testimonials updated successfully"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save testimonials",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (index, field, value) => {
    const updated = [...testimonials];
    updated[index][field] = value;
    setTestimonials(updated);
  };

  const addTestimonial = () => {
    setTestimonials([...testimonials, {
      quote: '',
      author: '',
      role: '',
      company: ''
    }]);
  };

  const removeTestimonial = (index) => {
    setTestimonials(testimonials.filter((_, i) => i !== index));
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-neutral-900">Testimonials</h2>
        <div className="flex gap-2">
          <Button onClick={addTestimonial} variant="outline">
            <Plus className="w-4 h-4 mr-2" />
            Add Testimonial
          </Button>
          <Button onClick={handleSave} disabled={saving} className="bg-blue-600 hover:bg-blue-700">
            <Save className="w-4 h-4 mr-2" />
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="border rounded-lg p-6 relative">
            <Button
              onClick={() => removeTestimonial(index)}
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4 text-red-600 hover:text-red-700"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
            
            <div className="space-y-4">
              <div>
                <Label>Quote</Label>
                <Textarea
                  value={testimonial.quote}
                  onChange={(e) => handleChange(index, 'quote', e.target.value)}
                  placeholder="What did they say?"
                  rows={3}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label>Author Name</Label>
                  <Input
                    value={testimonial.author}
                    onChange={(e) => handleChange(index, 'author', e.target.value)}
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <Label>Role/Title</Label>
                  <Input
                    value={testimonial.role}
                    onChange={(e) => handleChange(index, 'role', e.target.value)}
                    placeholder="CEO"
                  />
                </div>
                <div>
                  <Label>Company</Label>
                  <Input
                    value={testimonial.company}
                    onChange={(e) => handleChange(index, 'company', e.target.value)}
                    placeholder="Company Name"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default TestimonialsEditor;