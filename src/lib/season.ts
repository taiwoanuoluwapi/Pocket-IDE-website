/**
 * Christmas season: 1 December to 6 January, in the visitor's own time zone.
 * Add ?festive=1 or ?festive=0 to a URL to preview it on or off.
 */
export function isFestive(now = new Date()): boolean {
  if (typeof location !== 'undefined') {
    const flag = new URLSearchParams(location.search).get('festive');
    if (flag === '1') return true;
    if (flag === '0') return false;
  }
  const m = now.getMonth();
  return m === 11 || (m === 0 && now.getDate() <= 6);
}

export const FESTIVE = isFestive();
