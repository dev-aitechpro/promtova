import { describe, it, expect, vi, afterEach } from 'vitest';
import { copyToClipboard } from './copy';

type AnyWindow = { promtova?: unknown };
const setBridge = (v: unknown) => {
  (window as unknown as AnyWindow).promtova = v;
};

afterEach(() => {
  delete (window as unknown as AnyWindow).promtova;
});

describe('copyToClipboard (мост буфера Electron)', () => {
  it('использует нативный clipboard-мост, когда он доступен', async () => {
    const writeText = vi.fn(async () => true);
    setBridge({ clipboard: { writeText } });
    await expect(copyToClipboard('/audit')).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith('/audit');
  });

  it('при ошибке моста уходит в браузерные фолбэки и честно возвращает false', async () => {
    setBridge({
      clipboard: {
        writeText: async () => {
          throw new Error('no bridge');
        },
      },
    });
    // jsdom: navigator.clipboard нет, document.execCommand нет → false, без падений
    await expect(copyToClipboard('/audit')).resolves.toBe(false);
  });
});
