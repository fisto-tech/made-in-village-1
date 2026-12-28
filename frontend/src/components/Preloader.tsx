'use client';

import { useEffect, useState } from 'react';

const SESSION_KEY = 'miv_preloader_shown';

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY)) {
        setVisible(false);
        return;
      }
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // sessionStorage unavailable
    }

    const startTime = Date.now();
    const minDisplayMs = 1200;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    const finish = () => {
      const elapsed = Date.now() - startTime;
      const wait = Math.max(0, minDisplayMs - elapsed);
      fadeTimer = setTimeout(() => {
        setFading(true);
        hideTimer = setTimeout(() => setVisible(false), 500);
      }, wait);
    };

    if (document.readyState === 'complete') {
      finish();
    } else {
      window.addEventListener('load', finish, { once: true });
    }

    return () => {
      window.removeEventListener('load', finish);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      data-no-reveal
      className={`fixed inset-0 z-[9999] bg-[#FDFBF7] flex flex-col items-center justify-center transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <img
          src="/images/figma/logo.png"
          alt="Made in Village"
          className="w-40 sm:w-48 h-auto object-contain animate-pulse"
        />
        <div className="w-36 h-1 bg-[#EEDDB9] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#384401] rounded-full"
            style={{
              animation: 'miv-loader-bar 1.2s ease-out forwards',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes miv-loader-bar {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  );
}
