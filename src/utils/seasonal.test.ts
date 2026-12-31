import { describe, it, expect } from 'vitest';
import { isNewYearSeason, shouldOfferNyRollback } from './seasonal';
import { useThemeStore } from '../store/usePromtovaStore';

describe('isNewYearSeason', () => {
  it('декабрь и 1–12 января — сезон; остальное — нет', () => {
    expect(isNewYearSeason(new Date(2026, 11, 1))).toBe(true);
    expect(isNewYearSeason(new Date(2026, 11, 31))).toBe(true);
    expect(isNewYearSeason(new Date(2027, 0, 1))).toBe(true);
    expect(isNewYearSeason(new Date(2027, 0, 12))).toBe(true);
    expect(isNewYearSeason(new Date(2027, 0, 13))).toBe(false);
    expect(isNewYearSeason(new Date(2026, 10, 30))).toBe(false);
    expect(isNewYearSeason(new Date(2026, 5, 15))).toBe(false);
  });
});

describe('shouldOfferNyRollback', () => {
  it('предлагает откат только после 12 января 2027 и при включённом оформлении', () => {
    expect(shouldOfferNyRollback(new Date(2027, 0, 12, 23, 59), true, false)).toBe(false);
    expect(shouldOfferNyRollback(new Date(2027, 0, 13), true, false)).toBe(true);
    expect(shouldOfferNyRollback(new Date(2027, 1, 1), true, false)).toBe(true);
    expect(shouldOfferNyRollback(new Date(2027, 0, 20), false, false)).toBe(false);
    expect(shouldOfferNyRollback(new Date(2027, 0, 20), true, true)).toBe(false);
    expect(shouldOfferNyRollback(new Date(2026, 11, 31), true, false)).toBe(false);
  });
});

describe('тумблер новогоднего оформления в theme-сторе', () => {
  it('setNyFx переключает флаг, dismissNyOffer запоминает отклонение', () => {
    const s = () => useThemeStore.getState();
    s().setNyFx(false);
    expect(s().nyfxEnabled).toBe(false);
    s().setNyFx(true);
    expect(s().nyfxEnabled).toBe(true);
    s().dismissNyOffer();
    expect(s().nyOfferDismissed).toBe(true);
    // откат к стандартному не трогает саму тему
    const themeBefore = s().currentTheme;
    s().setNyFx(false);
    expect(s().currentTheme).toBe(themeBefore);
  });
});
