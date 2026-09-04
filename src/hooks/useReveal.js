import { useEffect } from 'react';

export function useReveal() {
  useEffect(() => {
    const revealItems = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -30px' }
      );
      revealItems.forEach((item) => observer.observe(item));
      return () => observer.disconnect();
    } else {
      revealItems.forEach((item) => item.classList.add('visible'));
    }
  }, []);
}
