export const round2 = num => Math.round(num * 100) / 100;
export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
export const translateX = x => `translate(${x}, 0)`;
export const translateY = y => `translate(0, ${y})`;
export const translateXY = (x, y) => `translate(${x}, ${y})`;

export const Color = {
  NormalLine: '#EBECF0',
  MainLine: '#C1C7D0',
  Highlighted: '#375DE7',
  HighlightedArea: '#8FA7FF',
};
