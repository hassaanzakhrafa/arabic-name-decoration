// Grapheme-safe combining-mark helper for Arabic/English name decoration.
const segmenter = new Intl.Segmenter("ar", { granularity: "grapheme" });

export function addMark(text, mark) {
  return [...segmenter.segment(text)]
    .map(({ segment }) => (segment === " " ? segment : segment + mark))
    .join("");
}

export function wrap(text, left = "꧁", right = "꧂") {
  return `${left} ${text} ${right}`;
}
