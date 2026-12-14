import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useCountUp(target: number, duration = 1100) {
  const [value, setValue] = useState(reduced() ? target : 0);
  const from = useRef(0);

  useEffect(() => {
    if (reduced()) {
      setValue(target);
      return;
    }
    const start = performance.now();
    const initial = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(initial + (target - initial) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}

export function Ring({ pct, caption }: { pct: number; caption?: string }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const [offset, setOffset] = useState(c);
  const shown = useCountUp(pct, 1300);

  useEffect(() => {
    const t = setTimeout(() => setOffset(c * (1 - pct / 100)), 120);
    return () => clearTimeout(t);
  }, [pct, c]);

  return (
    <div className="ring-wrap">
      <svg className="ring" viewBox="0 0 120 120" role="img" aria-label={`${pct}% ready`}>
        <circle className="ring-track" cx="60" cy="60" r={r} />
        <circle
          className="ring-bar"
          cx="60"
          cy="60"
          r={r}
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="ring-label">
        <b>{Math.round(shown)}%</b>
        {caption && <span>{caption}</span>}
      </div>
    </div>
  );
}

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref as RefObject<HTMLDivElement>}
      className={`reveal${inView ? ' in' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const COLORS = ['#2A52BE', '#FF1F7A', '#0A0A0A', '#8FA6E8', '#FF8FB9'];

export function Confetti({ seed }: { seed: string }) {
  const pieces = useMemo(() => {
    const n = 28;
    return Array.from({ length: n }, (_, i) => {
      const h = (seed.charCodeAt(i % seed.length) + i * 37) % 100;
      return {
        left: `${(h * 0.93 + 3).toFixed(1)}%`,
        delay: `${(i % 9) * 0.09}s`,
        duration: `${2.4 + (i % 5) * 0.22}s`,
        color: COLORS[i % COLORS.length],
        rotate: `${(i * 47) % 360}deg`,
        size: 6 + (i % 3) * 3,
      };
    });
  }, [seed]);

  if (reduced()) return null;

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => (
        <i
          key={i}
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            background: p.color,
            width: p.size,
            height: p.size * 1.6,
            transform: `rotate(${p.rotate})`,
          }}
        />
      ))}
    </div>
  );
}

export function Stepper({
  value,
  onChange,
  min = 0.5,
  max = 8,
  step = 0.5,
  label,
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label: string;
}) {
  const clamp = (n: number) => Math.min(max, Math.max(min, Math.round(n * 2) / 2));
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(clamp(value - step))}
        aria-label="Decrease hours"
        disabled={value <= min}
      >
        −
      </button>
      <div className="stepper-value">
        <b>{value}</b>
        <span>hours / day</span>
      </div>
      <button
        type="button"
        onClick={() => onChange(clamp(value + step))}
        aria-label="Increase hours"
        disabled={value >= max}
      >
        +
      </button>
    </div>
  );
}
