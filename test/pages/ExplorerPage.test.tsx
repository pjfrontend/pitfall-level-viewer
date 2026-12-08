import {fireEvent, render} from '@testing-library/react';
import {vi} from 'vitest';
import {ExplorerPage} from '../../src/pages/ExplorerPage';
import {initialStore, StoreProps} from '../../src/state/Store';
import {observable} from 'mobx';

// jsdom has no canvas, and drawing is covered by looking at the page.
vi.mock('../../src/components/ScreenDisplay', () => ({
  ScreenDisplay: () => <div data-testid="screen" />,
}));

const setup = () => {
  const store: StoreProps = observable({...initialStore});
  return {store, ...render(<ExplorerPage store={store} />)};
};

describe('ExplorerPage', () => {
  it('starts on screen 1', () => {
    const {getByTestId} = setup();
    expect(getByTestId('scr').textContent).toBe('Screen # 001');
  });

  it('moves with the buttons', () => {
    const {getByText, store} = setup();
    fireEvent.click(getByText('Right >'));
    expect(store.screenIndex).toBe(2);
    fireEvent.click(getByText('< Left'));
    expect(store.screenIndex).toBe(1);
  });

  it('moves with the arrow keys', () => {
    const {store} = setup();
    fireEvent.keyDown(window, {key: 'ArrowRight'});
    expect(store.screenIndex).toBe(2);
    fireEvent.keyDown(window, {key: 'ArrowLeft'});
    fireEvent.keyDown(window, {key: 'ArrowLeft'});
    expect(store.screenIndex).toBe(255);
  });

  it('jumps with the slider', () => {
    const {getByLabelText, store} = setup();
    fireEvent.change(getByLabelText('Screen number'), {target: {value: '138'}});
    expect(store.screenIndex).toBe(138);
  });
});
