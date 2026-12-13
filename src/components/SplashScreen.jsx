import { useCallback, useEffect, useRef, useState } from 'react';
import { AppLogo } from './AppLogo.jsx';

export function SplashScreen({ onComplete }) {
  const [exiting, setExiting] = useState(false);
  const [ready, setReady] = useState(false);
  const dismissedRef = useRef(false);
  const doneTimerRef = useRef(null);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setExiting(true);
    doneTimerRef.current = window.setTimeout(() => {
      onComplete?.();
    }, 600);
  }, [onComplete]);

  useEffect(() => {
    const readyTimer = window.setTimeout(() => {
      setReady(true);
    }, 3000);

    const handleInteract = () => dismiss();
    const listenTimer = window.setTimeout(() => {
      window.addEventListener('pointerdown', handleInteract);
      window.addEventListener('keydown', handleInteract);
    }, 150);

    return () => {
      window.clearTimeout(readyTimer);
      window.clearTimeout(listenTimer);
      if (doneTimerRef.current) window.clearTimeout(doneTimerRef.current);
      window.removeEventListener('pointerdown', handleInteract);
      window.removeEventListener('keydown', handleInteract);
    };
  }, [dismiss]);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Prescribe splash screen. Click or press any key to continue."
      onClick={dismiss}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center select-none cursor-pointer transition-all duration-[600ms] ease-out ${
        exiting ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
      style={{
        background:
          'linear-gradient(135deg, var(--zen-bg-start) 0%, var(--zen-bg-mid) 50%, var(--zen-bg-end) 100%)',
        color: 'var(--zen-text)',
      }}
    >
      <div className="relative flex flex-col items-center justify-center px-6">
        <div
          className="splash-aura absolute w-64 h-64 rounded-full blur-2xl pointer-events-none"
          style={{ background: 'var(--zen-accent-soft)', top: '-24px' }}
        />

        <AppLogo
          size={192}
          viewBox="220 200 1680 1680"
          className="overflow-visible relative"
          partClasses={{
            glass: 'splash-logo-part splash-glass',
            wave: 'splash-logo-part splash-wave',
            waveIdle: 'splash-logo-part splash-wave-idle',
            capsule: 'splash-logo-part splash-capsule',
            cross: 'splash-logo-part splash-cross',
          }}
        />

        <div className="mt-4 text-center">
          <h1 className="splash-title text-3xl font-extrabold">Prescribe</h1>
          <div
            className="splash-pill inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full text-xs font-semibold"
            style={{
              backgroundColor: 'var(--zen-accent-soft)',
              color: 'var(--zen-accent-text)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            Psychiatry Rx Studio
          </div>
          <p
            className={`mt-6 text-xs font-medium tracking-wide opacity-0 transition-opacity duration-500 ${
              ready ? 'opacity-60' : ''
            }`}
          >
            Click or press any key to continue
          </p>
        </div>
      </div>
    </div>
  );
}
