import { useCallback, useRef, useEffect } from 'react';

function useKnockDetector(pattern, onValid, tol = 75, reset = 3000) {
  const pressTimeStamps = useRef([]);
  const resetRef = useRef(null);

  const validateKnock = useCallback(() => {
    console.log('Validating Knock');
    const timings = pressTimeStamps.current.map(
      (n) => n - pressTimeStamps.current[0]
    );
    timings.shift();

    if (timings.length != pattern.length) {
      pressTimeStamps.current = [];
      console.log(
        'Invalid Knock: Timings - ',
        timings,
        ' ~ Expected Pattern - ',
        pattern
      );
      return;
    }

    const valid = timings.every(
      (val, idx) => Math.abs(val - pattern[idx]) < tol
    );
    if (valid) {
      console.log(
        'Valid Knock: Timings - ',
        timings,
        ' ~ Expected Pattern - ',
        pattern
      );
      onValid();
    } else {
      console.log(
        'Invalid Knock: Timings - ',
        timings,
        ' ~ Expected Pattern -',
        pattern
      );
    }

    pressTimeStamps.current = [];
    return;
  }, [pattern, onValid]);

  const handlePress = useCallback(() => {
    const now = Date.now();

    if (pressTimeStamps.current.length == 0) {
      console.log('Starting Reset Timer');
      resetRef.current = setTimeout(() => {
        validateKnock();
        resetRef.current = null;
      }, reset);
    }

    pressTimeStamps.current.push(now);
  }, [reset, validateKnock]);

  useEffect(() => {
    return () => {
      if (resetRef.current !== null) {
        clearTimeout(resetRef.current);
      }
    };
  }, []);

  return handlePress;
}

export default useKnockDetector;
