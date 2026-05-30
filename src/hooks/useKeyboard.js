import { useEffect, useRef } from 'react';

export function useKeyboard(onKey) {
  const keysRef = useRef(new Set());
  const onKeyRef = useRef(onKey);
  onKeyRef.current = onKey;

  useEffect(() => {
    const down = (e) => {
      const k = e.key.toLowerCase();
      keysRef.current.add(k);
      if (onKeyRef.current) onKeyRef.current(k, true);
      if (['w', 'a', 's', 'd', ' '].includes(k)) e.preventDefault();
    };
    const up = (e) => {
      keysRef.current.delete(e.key.toLowerCase());
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  return keysRef;
}
