/**
 * Generic Fibonacci LFSR, ported from the standalone `lfsr` repo.
 *
 * "Forward" shifts the register LEFT: the bits listed in `taps` are XORed
 * together and the result becomes the new bit 0.
 *
 * "Backward" shifts the register RIGHT and undoes a forward step exactly.
 * That reversibility is what lets Pitfall walk to the previous screen
 * without storing anything.
 */
export type LfsrWidth = 8 | 16 | 32;

export interface LfsrConfig {
  width: LfsrWidth;
  /** Bit indices XORed together to make the new bit 0 (forward). */
  taps: readonly number[];
  mask: number;
  /** Feedback polynomial, for display. */
  polynomial: string;
  /** Number of states before the sequence repeats (2^n - 1 when maximal). */
  period: number;
}

export const LFSR_CONFIGS: Record<LfsrWidth, LfsrConfig> = {
  8: {
    width: 8,
    taps: [7, 5, 4, 3],
    mask: 0xff,
    polynomial: 'x^8 + x^6 + x^5 + x^4 + 1',
    period: 255,
  },
  16: {
    width: 16,
    taps: [15, 4, 2, 1],
    mask: 0xffff,
    polynomial: 'x^16 + x^5 + x^3 + x^2 + 1',
    period: 65535,
  },
  32: {
    width: 32,
    taps: [31, 6, 5, 1],
    mask: 0xffffffff,
    polynomial: 'x^32 + x^7 + x^6 + x^2 + 1',
    period: 4294967295,
  },
};

const parity = (value: number, bits: readonly number[]): number =>
  bits.reduce((acc, bit) => acc ^ ((value >>> bit) & 1), 0);

/** The bit that is shifted in on a forward step. */
export const feedbackBit = (value: number, width: LfsrWidth = 8): number =>
  parity(value >>> 0, LFSR_CONFIGS[width].taps);

export const stepForward = (value: number, width: LfsrWidth = 8): number => {
  const {mask} = LFSR_CONFIGS[width];
  const v = (value & mask) >>> 0;
  return ((((v << 1) | feedbackBit(v, width)) & mask) >>> 0) as number;
};

/**
 * Backward taps. If the forward taps are t, the bit that fell off the top
 * is old[msb] = new[0] ^ XOR(new[t + 1]) for every other tap t.
 */
export const backwardTaps = (width: LfsrWidth = 8): number[] => {
  const {taps} = LFSR_CONFIGS[width];
  return [0, ...taps.filter(t => t !== width - 1).map(t => t + 1)];
};

export const stepBackward = (value: number, width: LfsrWidth = 8): number => {
  const {mask} = LFSR_CONFIGS[width];
  const v = (value & mask) >>> 0;
  const top = parity(v, backwardTaps(width));
  return (((v >>> 1) | (top << (width - 1))) & mask) >>> 0;
};

/** Counts steps until `start` comes round again. Only sensible for 8 and 16 bit. */
export const measurePeriod = (start: number, width: LfsrWidth = 8): number => {
  let state = stepForward(start, width);
  let steps = 1;
  while (state !== start) {
    state = stepForward(state, width);
    steps += 1;
  }
  return steps;
};

export const toBits = (value: number, width: LfsrWidth = 8): number[] =>
  Array.from({length: width}, (_, i) => (value >>> (width - 1 - i)) & 1);
