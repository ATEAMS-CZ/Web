import {RefObject, useEffect, useState} from 'react';

export const useInView = (ref: RefObject<Element>, margin: string) => {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), {rootMargin: margin});
    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [ref, margin]);

  return isInView;
};
