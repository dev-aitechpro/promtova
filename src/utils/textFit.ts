// Адаптивный подбор размера шрифта так, чтобы полное название промта уместилось в safe-zone.
// Используется компонентом <PromptTitle /> (см. src/components/ui/PromptTitle.tsx).
//
// В jsdom нет реальной геометрии (clientWidth/scrollHeight = 0), поэтому функция
// устойчива при нулевой ширине и в тестах не падает.

export interface FitOptions {
  maxLines?: number; // по умолчанию 2
  minFontSize?: number; // px, по умолчанию 11
  maxFontSize?: number; // px, по умолчанию 16
  paddingPx?: number; // safe-zone по горизонтали
  ellipsis?: boolean; // fallback, если не влезло даже на minFontSize
}

export const DEFAULT_FIT_OPTIONS: Required<FitOptions> = {
  maxLines: 2,
  minFontSize: 11,
  maxFontSize: 16,
  paddingPx: 8,
  ellipsis: true,
};

/**
 * Подбирает fontSize так, чтобы полный текст названия поместился в safe-zone контейнера.
 * Возвращает { fontSize, truncated }.
 */
export function fitPromptTitle(
  el: HTMLElement,
  fullText: string,
  opts?: FitOptions,
): { fontSize: number; truncated: boolean } {
  const { maxLines, minFontSize, maxFontSize, paddingPx, ellipsis } = {
    ...DEFAULT_FIT_OPTIONS,
    ...(opts ?? {}),
  };

  const availableWidth = el.clientWidth - paddingPx * 2;
  // Геометрия недоступна (jsdom / скрытый элемент): не рассчитываем — помечаем как
  // требующие усечения (визуально покажет tooltip), но не падаем.
  if (availableWidth <= 0) return { fontSize: maxFontSize, truncated: true };

  el.textContent = fullText;
  el.style.whiteSpace = 'normal';
  el.style.wordBreak = 'break-word';
  el.style.overflowWrap = 'anywhere';
  el.style.lineHeight = '1.25';
  // Сбрасываем ограничение по строкам, чтобы замер scrollHeight был честным.
  el.style.display = 'block';
  el.style.webkitLineClamp = '';
  el.style.webkitBoxOrient = '';
  el.style.overflow = 'visible';
  el.style.textOverflow = 'clip';

  for (let size = maxFontSize; size >= minFontSize; size--) {
    el.style.fontSize = `${size}px`;
    const lines = Math.round(el.scrollHeight / (size * 1.25));
    if (lines <= maxLines) {
      return { fontSize: size, truncated: false };
    }
  }

  // Не влезло даже на minFontSize — применяем clamp по maxLines.
  el.style.fontSize = `${minFontSize}px`;
  el.style.display = '-webkit-box';
  el.style.webkitLineClamp = String(maxLines);
  el.style.webkitBoxOrient = 'vertical';
  el.style.overflow = 'hidden';
  el.style.textOverflow = ellipsis ? 'ellipsis' : 'clip';
  return { fontSize: minFontSize, truncated: true };
}