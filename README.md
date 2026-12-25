# Arabic Name Decoration — Unicode Helpers

Small, dependency-free JavaScript helpers for turning plain Arabic and English names into decorated Unicode text that survives copy-paste into Instagram, Facebook, PUBG and Free Fire profiles.

## Why this exists

A decorated name is not a font. It is plain Unicode: mathematical letters, enclosed characters, combining diacritics and symbols. Two things break naive implementations:

1. **Combining marks attach to the previous character.** Splitting a string by code unit corrupts names. Segment by grapheme cluster instead.
2. **RTL names inside LTR pages reorder.** Isolate user text with `dir="auto"` and `<bdi>` instead of fighting the bidi algorithm.

## Usage

```js
const segmenter = new Intl.Segmenter("ar", { granularity: "grapheme" });

export function addMark(text, mark) {
  return [...segmenter.segment(text)]
    .map(({ segment }) => (segment === " " ? segment : segment + mark))
    .join("");
}

addMark("احمد", "ً"); // decorated, grapheme-safe
```

## Live tool

These helpers power a free copy-paste tool for [اسماء مزخرفة](https://xn--mgbaetpel3irb.com/) — decorated Arabic and English names for social profiles and games, no sign-up needed.

## Notes

- Test every style on a real Android phone and in the target app; preview fonts lie.
- Character limits differ per app (bytes vs code points vs graphemes), so keep short styles for username fields.
- AI helped draft this README; the tool and testing are mine.
