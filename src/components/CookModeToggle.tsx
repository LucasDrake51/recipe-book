import React, { useState, useEffect, useRef } from 'react';

export default function CookModeToggle() {
  const [active, setActive] = useState(false);
  const [supported, setSupported] = useState(true);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);

  useEffect(() => {
    if (!('wakeLock' in navigator)) {
      setSupported(false);
    }
    return () => {
      wakeLockRef.current?.release();
    };
  }, []);

  const toggleWakeLock = async () => {
    if (!active) {
      try {
        wakeLockRef.current = await navigator.wakeLock.request('screen');
        wakeLockRef.current.addEventListener('release', () => setActive(false));
        setActive(true);
      } catch {
        setActive(false);
      }
    } else {
      await wakeLockRef.current?.release();
      wakeLockRef.current = null;
      setActive(false);
    }
  };

  if (!supported) return null;

  return (
    <button
      type="button"
      onClick={toggleWakeLock}
      className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
        active
          ? 'border-stone-900 bg-stone-900 text-white'
          : 'border-stone-300 bg-white text-stone-700 hover:border-stone-900'
      }`}
    >
      {active ? 'Cook Mode: ON' : 'Cook Mode: OFF'}
    </button>
  );
}