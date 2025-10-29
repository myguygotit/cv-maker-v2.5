
'use client';

import { useEffect } from 'react';
import { useCv } from './CvContext';

const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const { theme } = useCv();

  useEffect(() => {
    const body = document.body;
    body.classList.remove('theme-neutral', 'theme-blue', 'theme-warm');
    body.classList.add(`theme-${theme}`);
  }, [theme]);

  return <>{children}</>;
};

export default ThemeProvider;
