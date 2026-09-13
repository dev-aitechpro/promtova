// Адаптивный заголовок промта: полное название всегда доступно (визуально или через tooltip).
import { useLayoutEffect, useRef, useState } from 'react';
import { fitPromptTitle } from '../../utils/textFit';
import { cn } from '../../utils/cn';

interface Props {
  title: string;
  alwaysTooltip?: boolean; // default true — показывать полное имя в tooltip всегда
  maxLines?: number; // default 2
  className?: string;
  style?: React.CSSProperties;
}

export const PromptTitle: React.FC<Props> = ({
  title,
  alwaysTooltip = true,
  maxLines = 2,
  className,
  style,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [truncated, setTruncated] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const recompute = () => {
      if (!ref.current) return;
      const { truncated } = fitPromptTitle(ref.current, title, { maxLines });
      setTruncated(truncated);
    };

    // jsdom не реализует ResizeObserver — обходимся единичным расчётом (где это возможно).
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(recompute)
        : null;
    if (ro) ro.observe(el);

    recompute();
    return () => {
      if (ro) ro.disconnect();
    };
  }, [title, maxLines]);

  return (
    <span
      ref={ref}
      className={cn('prompt-title block', className)}
      style={style}
      title={alwaysTooltip || truncated ? title : undefined}
      data-truncated={truncated || undefined}
      aria-label={title}
    >
      {title}
    </span>
  );
};

export default PromptTitle;