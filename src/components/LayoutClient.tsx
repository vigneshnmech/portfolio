'use client';

import SmoothScroll from './SmoothScroll';
import PremiumCursor from './PremiumCursor';

export default function LayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SmoothScroll>
        {children}
      </SmoothScroll>
      <PremiumCursor />
    </>
  );
}
