import {observable, action} from 'mobx';
import {SCREEN_DATA_001} from './constants';
import {
  wrapAroundScreenIndex,
  right_random,
  left_random,
  getScreenDataByIndex,
} from '../helpers/PitfallAlgo';

export interface StoreProps {
  stageData: number;
  screenIndex: number;
}

export const initialStore: StoreProps = {
  stageData: SCREEN_DATA_001,
  screenIndex: 1,
};

export const store: StoreProps = observable({...initialStore});

/** Walk one screen left (-1) or right (+1) by stepping the LFSR. */
export const nextLevel = action(
  (state: StoreProps, newScreenIndex: number): void => {
    const nextFn: (value: number) => number =
      newScreenIndex > 0 ? right_random : left_random;
    state.stageData = nextFn(state.stageData);
    state.screenIndex = wrapAroundScreenIndex(
      state.screenIndex + newScreenIndex
    );
  }
);

/** Jump straight to a screen (1-255). Replays the LFSR from screen 1. */
export const goToScreen = action(
  (state: StoreProps, screenIndex: number): void => {
    if (!Number.isFinite(screenIndex)) {
      return;
    }
    const index = wrapAroundScreenIndex(Math.round(screenIndex));
    state.screenIndex = index;
    state.stageData = getScreenDataByIndex(index);
  }
);
