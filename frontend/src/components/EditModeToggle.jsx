import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Edit, Eye, Settings, LogOut, Save } from 'lucide-react';
import { toast } from '../hooks/use-toast';

const EditModeToggle = () => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    setIsAdmin(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUsername');
    setIsAdmin(false);
    setIsEditMode(false);
    toast({
      title: "Logged Out",
      description: "You have been logged out successfully"
    });
    navigate('/');
  };

  const goToDashboard = () => {
    navigate('/admin/dashboard');
  };

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-3">
      {/* Edit Mode Toggle */}
      <Button
        onClick={() => setIsEditMode(!isEditMode)}
        className={`${
          isEditMode 
            ? 'bg-green-600 hover:bg-green-700' 
            : 'bg-blue-600 hover:bg-blue-700'
        } shadow-xl px-6 py-6 text-base font-semibold`}
      >
        {isEditMode ? (
          <>
            <Eye className="w-5 h-5 mr-2" />
            Preview Mode
          </>
        ) : (
          <>
            <Edit className="w-5 h-5 mr-2" />
            Edit Mode
          </>
        )}
      </Button>

      {/* Quick Actions */}
      {isEditMode && (
        <div className="flex flex-col gap-2 bg-white rounded-lg shadow-xl p-3 border border-neutral-200">
          <Button
            onClick={goToDashboard}
            variant="outline"
            size="sm"
            className="justify-start"
          >
            <Settings className="w-4 h-4 mr-2" />
            Dashboard
          </Button>
          <Button
            onClick={handleLogout}
            variant="outline"
            size="sm"
            className="justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      )}

      {/* Edit Mode Indicator */}
      {isEditMode && (
        <div className="bg-yellow-100 border-2 border-yellow-400 rounded-lg p-3 text-sm font-medium text-yellow-900">
          🎨 Edit Mode Active
          <div className="text-xs mt-1 text-yellow-700">
            Hover over elements to edit
          </div>
        </div>
      )}
    </div>
  );
};

export default EditModeToggle;
