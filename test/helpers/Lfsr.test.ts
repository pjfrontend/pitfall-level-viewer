import {
  LFSR_CONFIGS,
  LfsrWidth,
  backwardTaps,
  feedbackBit,
  measurePeriod,
  stepBackward,
  stepForward,
  toBits,
} from '../../src/helpers/Lfsr';

describe('Lfsr', () => {
  it('matches the values from the original lfsr repo', () => {
    expect(stepForward(1, 8)).toBe(2);
    expect(stepBackward(1, 8)).toBe(0x80);
    expect(stepForward(0xc4, 8)).toBe(137);
    expect(stepBackward(0xc4, 8)).toBe(0xe2);
  });

  it('cycles through every non-zero byte exactly once', () => {
    const seen = new Set<number>();
    let v = 0xc4;
    do {
      seen.add(v);
      v = stepForward(v, 8);
    } while (v !== 0xc4);
    expect(seen.size).toBe(255);
    expect(seen.has(0)).toBe(false);
  });

  it('is reversible for every 8 bit state', () => {
    for (let v = 1; v < 256; v++) {
      expect(stepBackward(stepForward(v, 8), 8)).toBe(v);
      expect(stepForward(stepBackward(v, 8), 8)).toBe(v);
    }
  });

  it.each([16, 32] as LfsrWidth[])('is reversible at %i bits', width => {
    const mask = LFSR_CONFIGS[width].mask;
    for (let i = 1; i < 5000; i++) {
      const v = (Math.imul(i, 2654435761) >>> 0) & mask;
      if (v === 0) continue;
      expect(stepBackward(stepForward(v, width), width)).toBe(v >>> 0);
    }
  });

  it('measures the 8 and 16 bit periods', () => {
    expect(measurePeriod(0xc4, 8)).toBe(255);
    expect(measurePeriod(0xc4c4, 16)).toBe(65535);
  });

  it('keeps zero at zero', () => {
    expect(stepForward(0, 8)).toBe(0);
    expect(stepBackward(0, 8)).toBe(0);
  });

  it('exposes the feedback bit and the derived backward taps', () => {
    expect(feedbackBit(0xc4, 8)).toBe(1);
    expect(backwardTaps(8)).toEqual([0, 6, 5, 4]);
    expect(backwardTaps(16)).toEqual([0, 5, 3, 2]);
    expect(backwardTaps(32)).toEqual([0, 7, 6, 2]);
  });

  it('converts a value to msb-first bits', () => {
    expect(toBits(0xc4, 8)).toEqual([1, 1, 0, 0, 0, 1, 0, 0]);
    expect(toBits(1, 16)).toHaveLength(16);
  });
});
