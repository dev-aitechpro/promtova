import { useEffect, useRef, useState } from 'react';
import { Snowflake } from 'lucide-react';
import Button from './ui/Button';
import { useThemeStore } from '../store/usePromtovaStore';
import { shouldOfferNyRollback } from '../utils/seasonal';

// =============== Новогоднее оформление (оверлей поверх темы) ===============
// Снег на canvas + гирлянда по верху окна. Тема не меняется: выключение
// тумблера (или кнопка отката в плашке) полностью возвращает обычный вид.

const BULB_COLORS = ['#FF6B35', '#35C98A', '#E56B6F', '#FFD166', '#4A8EC9'];

const Garland = () => {
  const [count, setCount] = useState(() =>
    Math.max(14, Math.min(64, Math.floor(window.innerWidth / 52))),
  );
  useEffect(() => {
    const onResize = () =>
      setCount(Math.max(14, Math.min(64, Math.floor(window.innerWidth / 52))));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-0 right-0 top-0 z-30 flex items-start justify-between px-3"
    >
      {Array.from({ length: count }, (_, i) => {
        const sag = Math.sin((i / Math.max(1, count - 1)) * Math.PI * 3) * 5 + 3;
        const color = BULB_COLORS[i % BULB_COLORS.length];
        return (
          <div key={i} className="flex flex-col items-center" style={{ transform: `translateY(${sag}px)` }}>
            <div style={{ width: 1, height: 7, background: 'rgba(255,255,255,0.28)' }} />
            <div
              className="ny-bulb"
              style={{
                width: 7,
                height: 10,
                background: color,
                color,
                animationDelay: `${(i % 7) * 0.24}s`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  phase: number;
}

const Snowfall = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = window.innerWidth;
    let h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    const count = Math.min(150, Math.max(40, Math.floor(w / 10)));
    const rand = (min: number, max: number) => min + Math.random() * (max - min);
    const flakes: Flake[] = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: rand(0.8, 2.6),
      vy: rand(0.35, 1.15),
      phase: rand(0, Math.PI * 2),
    }));
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        if (!reduced) {
          f.y += f.vy;
          f.x += Math.sin(t / 1600 + f.phase) * 0.35;
          if (f.y > h + 4) {
            f.y = -4;
            f.x = Math.random() * w;
          }
        }
      }
    };
    if (reduced) {
      draw(0);
      return;
    }
    let raf = 0;
    let running = true;
    const loop = (t: number) => {
      if (!running) return;
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const onVisibility = () => {
      // Пауза вне экрана: снег не должен жечь кадры в фоне
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    const onResize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    };
    window.addEventListener('resize', onResize);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[5]"
    />
  );
};

export const SeasonalFx = () => (
  <>
    <Snowfall />
    <Garland />
  </>
);

/** Плашка предложения отката: появляется после 12 января 2027, пока оформление включено и предложение не отклонено. */
export const NyRollbackBanner = () => {
  const nyfxEnabled = useThemeStore((s) => s.nyfxEnabled);
  const nyOfferDismissed = useThemeStore((s) => s.nyOfferDismissed);
  const setNyFx = useThemeStore((s) => s.setNyFx);
  const dismissNyOffer = useThemeStore((s) => s.dismissNyOffer);
  const [now] = useState(() => new Date());

  if (!shouldOfferNyRollback(now, nyfxEnabled, nyOfferDismissed)) return null;

  return (
    <div className="animate-slide-up fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
      <div className="glass-strong flex items-center gap-3 rounded-full py-2 pl-4 pr-2">
        <Snowflake size={15} style={{ color: 'var(--status-info)' }} />
        <span className="whitespace-nowrap text-[12.5px]" style={{ color: 'var(--text-primary)' }}>
          Новогоднее оформление больше не актуально
        </span>
        <Button variant="primary" size="sm" onClick={() => setNyFx(false)}>
          Вернуть стандартное
        </Button>
        <Button variant="ghost" size="sm" onClick={dismissNyOffer}>
          Оставить пока
        </Button>
      </div>
    </div>
  );
};
