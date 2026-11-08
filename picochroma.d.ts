/**
 * Style terminal text using space- or comma-separated modifiers.
 *
 * @param text Text to style.
 * @param format Named colors, backgrounds, effects, or rgb()/bgrgb() colors.
 * Styles apply left to right; the last conflicting color wins.
 * @returns Styled text, or the original text when styling is disabled or unrecognized.
 * @example
 * c('Success', 'green bold')
 * c('Custom color', 'rgb(#ff8800) bg-black')
 */
declare const c: Colors;
export default c;

/** A reusable formatter for a single text value. */
export type StyleFunction = (text: string) => string;

/** A styling function with a reusable style factory. */
export interface Colors {
  /** Resolved color support, captured when this instance is created. */
  readonly level: ResolvedColorLevel;
  /** Apply a format to text; the last conflicting color wins. */
  (text: string, format?: string): string;
  /** Parse a format once using this instance's color settings, then reuse it. */
  style(format?: string): StyleFunction;
  /** Remove ANSI SGR color, background, and effect codes, preserving other text and controls. */
  strip(text: string): string;
  /** Report rejected tokens independently of the current color level. */
  validateFormat(format?: string): FormatIssue[];
}

/** Automatic detection, disabled styling, or an explicit palette. */
export type ColorLevel = 'auto' | ResolvedColorLevel;

/** A detected or explicit palette; never 'auto'. */
export type ResolvedColorLevel = 0 | 16 | 256 | 'truecolor';

export interface ColorOptions {
  /** Explicit levels override environment variables and TTY detection. Default: 'auto'. */
  level?: ColorLevel;
  /** Output stream used for automatic detection. Default: 'stdout'. Does not write output. */
  stream?: 'stdout' | 'stderr';
}

/**
 * Create an independent styling function with the same signature as the default export.
 * Automatic detection is captured when this function is called.
 * @example
 * const errorColor = createColors({ stream: 'stderr' });
 * const plain = createColors({ level: 0 });
 */
export function createColors(options?: ColorOptions): typeof c;

/** A rejected format token and why it was rejected. */
export interface FormatIssue {
  token: string;
  reason: 'unknown-style' | 'invalid-color';
}

/** Report rejected tokens in input order. An empty array means the format is valid. */
export function validateFormat(format?: string): FormatIssue[];
