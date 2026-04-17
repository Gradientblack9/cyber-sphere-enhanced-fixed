"use client"

import dynamic from 'next/dynamic';
import {useEffect, useState} from 'react';

const Dither = dynamic(() => import('@/components/dither'), {
  ssr: false,
  loading: () => <div className="h-full w-full dither-fallback" />,
});

export function DitherBackground() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsReady(true), 250);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <div className="fixed inset-0 z-[1] pointer-events-none overflow-hidden">
      <div className="absolute inset-0 dither-fallback" />
      {isReady && (
        <div className="absolute inset-0 opacity-80 mix-blend-screen">
          <Dither
            waveColor={[0, 0.55, 1]}
            disableAnimation={false}
            enableMouseInteraction={false}
            mouseRadius={0.45}
            colorNum={6}
            pixelSize={3}
            waveAmplitude={0.55}
            waveFrequency={2.8}
            waveSpeed={0.055}
          />
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-black/15" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.28)_70%,rgba(0,0,0,0.72)_100%)]" />
    </div>
  );
}
