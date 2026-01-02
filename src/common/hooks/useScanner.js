import { useEffect, useRef } from 'react';

/**
 * useScanner - Global/Local Barcode Listener
 * @param {function} onScan - Callback when a barcode is successfully captured
 * @param {number} bufferDelay - Max time (ms) between keystrokes to count as a scan
 */
const useScanner = (onScan, bufferDelay = 30) => {
  const buffer = useRef('');
  const lastKeyTime = useRef(Date.now());

  useEffect(() => {
    const handleKeyDown = (e) => {
      const currentTime = Date.now();
      const timeDiff = currentTime - lastKeyTime.current;

      // 1. If the delay between keys is too long, it's a human typing, reset.
      if (timeDiff > bufferDelay) {
        buffer.current = '';
      }

      // 2. Ignore modifier keys
      if (e.key === 'Shift' || e.key === 'Control' || e.key === 'Alt') return;

      // 3. If "Enter" is pressed, the scan is complete
      if (e.key === 'Enter') {
        if (buffer.current.length > 2) {
          onScan(buffer.current);
          buffer.current = ''; // Clear for next scan
        }
        return;
      }

      // 4. Build the buffer
      buffer.current += e.key;
      lastKeyTime.current = currentTime;
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onScan, bufferDelay]);
};

export default useScanner;