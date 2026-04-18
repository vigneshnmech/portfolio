'use client';

import { ThemeProvider } from '@/context/ThemeContext';
import SmoothScroll from './SmoothScroll';
import PremiumCursor from './PremiumCursor';

export default function LayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <SmoothScroll>
        {children}
      </SmoothScroll>
      <PremiumCursor />
    </ThemeProvider>
  );
}
