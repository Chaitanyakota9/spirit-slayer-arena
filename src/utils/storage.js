const KEY = 'spirit-slayer-best-v1';

export function loadBest() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { score: 0, wave: 0 };
    const parsed = JSON.parse(raw);
    if (typeof parsed?.score !== 'number') return { score: 0, wave: 0 };
    return { score: parsed.score, wave: parsed.wave ?? 0 };
  } catch {
    return { score: 0, wave: 0 };
  }
}

export function saveBest(best) {
  try {
    localStorage.setItem(KEY, JSON.stringify(best));
  } catch {
    /* storage disabled — silently ignore */
  }
}
