export type GenerateVariant =
  | "ui"
  | "generation"
  | "text"
  | "small-text"
  | "image"
  | "auto"
  | "transform"
  | "scan"
  | "analyze";

export interface GenerateOptions {
  variant?: GenerateVariant;
  mode?: "skeleton" | "skeleton-texts";
  duration?: number;
  delay?: number;
  fadeAt?: number;
  fadeIn?: number;
  fadeBlur?: number;
  fadeDelay?: number;
  fade?: number;
  fadeStagger?: number | null;
  fadeBy?: "character" | "word" | "gradient";
  sequenceEase?: string | [number, number, number, number];
  particles?: boolean;
  guides?: boolean;
  focus?: boolean;
  readout?: boolean;
  dotScale?: number;
  display?: number;
  maxParts?: number;
  maxGlyphs?: number;
  onDone?: ((el: HTMLElement) => void) | null;
}

export interface GenerateRun {
  finished: Promise<void>;
  cancel: () => void;
  element: HTMLElement;
}

export function generate(
  element: HTMLElement,
  options?: GenerateOptions
): GenerateRun;

export function auto(): void;
