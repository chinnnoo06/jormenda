import { useCallback, useEffect, useState } from 'react';

/** Cuenta regresiva en segundos; arranca en `initialSeconds` y se detiene en 0. */
export const useCountdown = (initialSeconds: number) => {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    if (seconds <= 0) return;
    const timeout = setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => clearTimeout(timeout);
  }, [seconds]);

  const restart = useCallback(() => setSeconds(initialSeconds), [initialSeconds]);

  return { seconds, restart };
};
