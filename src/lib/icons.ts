/**
 * Some skill icons are drawn in pure black/white and vanish on a dark
 * background. Returns true when an inline SVG only uses black (and white),
 * so it can be inverted in dark mode without wrecking coloured logos.
 */
export function isMonochromeIcon(svg?: string) {
    if (!svg) return false;
    const colors = svg.match(/#[0-9a-fA-F]{3,6}\b/g) ?? [];
    const isBlack = (c: string) => /^#(000|000000)$/.test(c);
    const isWhite = (c: string) => /^#(fff|ffffff)$/i.test(c);
    return colors.some(isBlack) && colors.every((c) => isBlack(c) || isWhite(c));
}
