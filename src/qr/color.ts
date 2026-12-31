/** Relative luminance (WCAG) of a #rrggbb color. */
export function relativeLuminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export type ContrastLevel = 'ok' | 'moderate' | 'low';

/** Same thresholds as the QuickeR app. */
export function contrastLevel(foreground: string, background: string): ContrastLevel {
  const ratio = contrastRatio(foreground, background);
  if (ratio < 2) return 'low';
  if (ratio < 2.5) return 'moderate';
  return 'ok';
}
