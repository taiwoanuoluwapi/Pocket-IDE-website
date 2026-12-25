/**
 * Seasonal theme switch. Kept off by default so the landing page stays clean
 * and timeless; append ?festive=1 to preview the seasonal theme.
 */
export function isFestive(): boolean {
  if (typeof location !== 'undefined') {
    const flag = new URLSearchParams(location.search).get('festive');
    if (flag === '1') return true;
  }
  return false;
}

export const FESTIVE = isFestive();
