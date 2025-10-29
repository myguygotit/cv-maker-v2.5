'use client';

import SummarySection from './sections/SummarySection';
import ExperienceSection from './sections/ExperienceSection';

const EditorPanel = () => {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold text-primary tracking-tighter">AI CV Builder</h1>
        <p className="text-lg text-foreground/70">
          Fill in your details and watch your CV come to life.
        </p>
      </header>
      <SummarySection />
      <ExperienceSection />
      {/* More sections will be added here */}
    </div>
  );
};

export default EditorPanel;
