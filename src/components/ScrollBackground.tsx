import { useEffect, useState } from 'react';

export default function ScrollBackground() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = window.scrollY;
      const progress = Math.min(scrolled / documentHeight, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Interpolate between pastel colors based on scroll progress
  const getGradientColors = (progress: number) => {
    const colors = [
      { top: '#FFD6E8', bottom: '#E6D9FF' }, // Pink to Lavender
      { top: '#E6D9FF', bottom: '#D6E9FF' }, // Lavender to Blue
      { top: '#D6E9FF', bottom: '#D6FFE9' }, // Blue to Mint
      { top: '#D6FFE9', bottom: '#FFE9D6' }, // Mint to Peach
      { top: '#FFE9D6', bottom: '#FFF9D6' }, // Peach to Yellow
    ];

    const index = Math.floor(progress * (colors.length - 1));
    const nextIndex = Math.min(index + 1, colors.length - 1);
    const localProgress = (progress * (colors.length - 1)) - index;

    const interpolateColor = (color1: string, color2: string, factor: number) => {
      const c1 = parseInt(color1.slice(1), 16);
      const c2 = parseInt(color2.slice(1), 16);

      const r1 = (c1 >> 16) & 0xff;
      const g1 = (c1 >> 8) & 0xff;
      const b1 = c1 & 0xff;

      const r2 = (c2 >> 16) & 0xff;
      const g2 = (c2 >> 8) & 0xff;
      const b2 = c2 & 0xff;

      const r = Math.round(r1 + (r2 - r1) * factor);
      const g = Math.round(g1 + (g2 - g1) * factor);
      const b = Math.round(b1 + (b2 - b1) * factor);

      return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
    };

    return {
      top: interpolateColor(colors[index].top, colors[nextIndex].top, localProgress),
      bottom: interpolateColor(colors[index].bottom, colors[nextIndex].bottom, localProgress),
    };
  };

  const { top, bottom } = getGradientColors(scrollProgress);

  return (
    <div
      className="fixed inset-0 -z-10 transition-all duration-1000 ease-out"
      style={{
        background: `linear-gradient(to top, ${bottom}, ${top})`,
      }}
    />
  );
}
