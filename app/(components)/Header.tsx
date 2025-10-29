'use client';

import { useCv } from '../../(context)/CvContext';
import { Button } from '../ui/Button';
import { Sun, Moon, Palette, FileDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { exportToPdf } from '../../(lib)/export';

const Header = () => {
  const { theme, setTheme, editorMode, setEditorMode, cvData } = useCv();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark');
    setIsDark(isDarkMode);
  }, []);

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle('dark');
    setIsDark(!isDark);
  };

  const handleExport = () => {
    const fileName = `${cvData.personalInfo.name.replace(' ', '_')}_CV`;
    exportToPdf('cv-preview-container', fileName);
  };

  return (
    <header className="p-4 bg-card border-b border-border flex justify-between items-center">
      <div>
        {/* Logo or Title can go here */}
      </div>
      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={() => setEditorMode(editorMode === 'casual' ? 'professional' : 'casual')}>
          {editorMode === 'casual' ? 'Professional Mode' : 'Casual Mode'}
        </Button>
        
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setTheme('neutral')} className={theme === 'neutral' ? 'ring-2 ring-primary' : ''}>
                <div className="w-4 h-4 rounded-full bg-gray-500" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setTheme('blue')} className={theme === 'blue' ? 'ring-2 ring-primary' : ''}>
                <div className="w-4 h-4 rounded-full bg-blue-500" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setTheme('warm')} className={theme === 'warm' ? 'ring-2 ring-primary' : ''}>
                <div className="w-4 h-4 rounded-full bg-orange-500" />
            </Button>
        </div>

        <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
          {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>

        <Button onClick={handleExport}>
          <FileDown className="mr-2 h-4 w-4" /> Export PDF
        </Button>
      </div>
    </header>
  );
};

export default Header;
