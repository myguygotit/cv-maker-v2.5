'use client';

import EditorPanel from './(components)/editor/EditorPanel';
import CvPreview from './(components)/preview/CvPreview';
import Header from './(components)/Header';

export default function Home() {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="flex flex-1 min-h-0 w-full bg-background text-foreground">
        <div className="w-1/2 border-r border-border p-8 overflow-y-auto">
          <EditorPanel />
        </div>
        <div className="w-1/2 p-8 bg-secondary/50 overflow-y-auto">
          <CvPreview />
        </div>
      </main>
    </div>
  );
}