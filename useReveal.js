import { useEffect, useRef } from 'react';

export default function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    node.style.opacity = '1';
    node.style.transform = 'translateY(0)';
  }, []);

  return ref;
}
