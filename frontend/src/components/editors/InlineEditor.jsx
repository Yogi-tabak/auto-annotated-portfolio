import React, { useState } from 'react';
import axios from 'axios';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { toast } from '../../hooks/use-toast';
import { Edit, Save, X, Upload, Image as ImageIcon } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const InlineEditor = ({ 
  type, // 'text', 'textarea', 'image', 'color', 'number'
  value, 
  field,
  section, // 'personal', 'projects', 'skills', etc.
  onSave,
  label,
  className = ''
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      // Call the appropriate API endpoint based on section
      await axios.put(`${API}/portfolio/${section}`, {
        [field]: editValue
      });
      
      onSave(editValue);
      setIsEditing(false);
      
      toast({
        title: "Success",
        description: `${label || field} updated successfully`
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

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post(`${API}/portfolio/upload-image`, formData);
      const imageUrl = `${BACKEND_URL}${response.data.url}`;
      setEditValue(imageUrl);
      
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
    } finally {
      setUploading(false);
    }
  };

  // Check if user is admin
  const isAdmin = localStorage.getItem('adminToken');

  if (!isAdmin) {
    // No edit button for non-admin users
    return (
      <div className={className}>
        {type === 'image' ? (
          <img src={value} alt={label} className="w-full h-full object-cover" />
        ) : (
          <span>{value}</span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative group ${className}`}>
      {/* Display Value */}
      <div className="relative">
        {type === 'image' ? (
          <img src={value} alt={label} className="w-full h-full object-cover" />
        ) : (
          <span>{value}</span>
        )}
        
        {/* Edit Button Overlay */}
        <button
          onClick={() => setIsEditing(true)}
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-blue-600 text-white p-2 rounded-full shadow-lg hover:bg-blue-700"
          title={`Edit ${label || field}`}
        >
          <Edit className="w-4 h-4" />
        </button>
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit {label || field}</DialogTitle>
            <DialogDescription>
              Make changes to your {label?.toLowerCase() || field}. Click save when you're done.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {type === 'text' && (
              <div>
                <Label htmlFor="edit-value">{label || field}</Label>
                <Input
                  id="edit-value"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  placeholder={`Enter ${label?.toLowerCase() || field}`}
                />
              </div>
            )}

            {type === 'textarea' && (
              <div>
                <Label htmlFor="edit-value">{label || field}</Label>
                <Textarea
                  id="edit-value"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  placeholder={`Enter ${label?.toLowerCase() || field}`}
                  rows={6}
                />
              </div>
            )}

            {type === 'image' && (
              <div>
                <Label>Current Image</Label>
                <img src={editValue} alt="Preview" className="w-full h-48 object-cover rounded mb-4" />
                
                <Label>Image URL</Label>
                <Input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  placeholder="Enter image URL"
                  className="mb-4"
                />
                
                <div className="border-2 border-dashed border-neutral-300 rounded-lg p-8 text-center">
                  <ImageIcon className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
                  <p className="text-sm text-neutral-600 mb-4">
                    Or upload a new image
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById('image-upload').click()}
                    disabled={uploading}
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    {uploading ? 'Uploading...' : 'Choose File'}
                  </Button>
                  <input
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </div>
              </div>
            )}

            {type === 'color' && (
              <div>
                <Label htmlFor="edit-value">{label || field}</Label>
                <div className="flex gap-4 items-center">
                  <Input
                    id="edit-value"
                    type="color"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="w-20 h-12"
                  />
                  <Input
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    placeholder="#000000"
                  />
                </div>
              </div>
            )}

            {type === 'number' && (
              <div>
                <Label htmlFor="edit-value">{label || field}</Label>
                <Input
                  id="edit-value"
                  type="number"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  placeholder={`Enter ${label?.toLowerCase() || field}`}
                />
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsEditing(false)}>
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={saving} className="bg-blue-600 hover:bg-blue-700">
              <Save className="w-4 h-4 mr-2" />
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default InlineEditor;