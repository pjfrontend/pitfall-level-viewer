import {MASK_1_BYTE, SCREEN_DATA_001} from '../state/constants';
import {stepBackward, stepForward} from './Lfsr';

/**
 * Pitfall! keeps no level data. Every screen is one byte, and the next byte
 * is the previous one pushed through an 8 bit LFSR.
 *
 * Naming note: these names follow the direction the player walks, so
 * `right_random` is the forward (left shifting) LFSR step and `left_random`
 * is its inverse.
 */
export const left_random = (value: number): number =>
  stepBackward(value & MASK_1_BYTE, 8);

export const right_random = (value: number): number =>
  stepForward(value & MASK_1_BYTE, 8);

export const wrapAroundScreenIndex = (value: number): number => {
  if (value < 1) {
    return 255;
  } else if (value > 255) {
    return 1;
  }
  return value;
};

export const getScreenDataByIndex = (value: number): number => {
  const formattedIndex = wrapAroundScreenIndex(value);
  let index = 1;
  let data = SCREEN_DATA_001;
  while (index < formattedIndex) {
    data = right_random(data);
    index += 1;
  }
  return data;
};
