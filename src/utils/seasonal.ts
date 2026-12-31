// Сезонное (новогоднее) оформление: окно                                        
// активности и момент, после которого предлагается откат к стандартному.
// Само оформление — оверлей (снег/гирлянда), темы оно не меняет, поэтому
// откат всегда чистый: выключил слой — вернулся прежний вид.

/** Сезон: декабрь целиком и 1–12 января (традиционное окно новогодних праздников). */
export const isNewYearSeason = (now: Date = new Date()): boolean => {
  const month = now.getMonth(); // 0 = январь, 11 = декабрь
  return month === 11 || (month === 0 && now.getDate() <= 12);
};

/** С этого момента (13 января 2027) при включённом оформлении предлагаем откат. */
export const NY_ROLLBACK_AFTER = new Date(2027, 0, 13);

/** Показывать ли предложение отката: оформление включено, ещё не отклонено, дата прошла. */
export const shouldOfferNyRollback = (
  now: Date,
  fxEnabled: boolean,
  offerDismissed: boolean,
): boolean => fxEnabled && !offerDismissed && now.getTime() >= NY_ROLLBACK_AFTER.getTime();
