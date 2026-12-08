import {initialStore, StoreProps, nextLevel, goToScreen} from '../../src/state/Store';
import {SCREEN_DATA_001, SCREEN_DATA_255} from '../../src/state/constants';

describe('Store', () => {
  let store: StoreProps;
  beforeEach(() => {
    store = {...initialStore};
  });

  it('goes left', () => {
    expect(store.screenIndex).toBe(1);
    expect(store.stageData).toBe(SCREEN_DATA_001);
    nextLevel(store, -1);
    expect(store.screenIndex).toBe(255);
    expect(store.stageData).toBe(SCREEN_DATA_255);
  });

  it('goes right', () => {
    expect(store.screenIndex).toBe(1);
    expect(store.stageData).toBe(SCREEN_DATA_001);
    nextLevel(store, 1);
    expect(store.screenIndex).toBe(2);
    expect(store.stageData).toBe(137);
  });

  it('jumps to any screen and agrees with walking there', () => {
    goToScreen(store, 138);
    expect(store.screenIndex).toBe(138);
    expect(store.stageData).toBe(0b10101001);

    const walker: StoreProps = {...initialStore};
    for (let i = 1; i < 138; i++) nextLevel(walker, 1);
    expect(walker.stageData).toBe(store.stageData);
  });

  it('wraps out of range jumps and ignores NaN', () => {
    goToScreen(store, 256);
    expect(store.screenIndex).toBe(1);
    goToScreen(store, NaN);
    expect(store.screenIndex).toBe(1);
  });
});
