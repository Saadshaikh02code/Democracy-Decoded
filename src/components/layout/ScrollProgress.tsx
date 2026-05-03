import { useScrollProgress } from '../../hooks/useScrollAnimation';

export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      className="fixed top-0 left-0 right-0 h-0.5 z-[60] origin-left"
      style={{
        transform: `scaleX(${progress})`,
        background: 'linear-gradient(90deg, #FF9933, #FFFFFF, #138808)',
      }}
      role="progressbar"
      aria-valuenow={Math.round(progress * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Page scroll progress"
    />
  );
}
