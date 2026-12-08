import {render} from '@testing-library/react';
import {NumberDisplayProps, NumberDisplay} from '../../src/components/NumberDisplay';

const setup = (props: NumberDisplayProps) => {
  const utils = render(<NumberDisplay {...props} />);
  const screen = utils.getByTestId('scr');
  const dec = utils.getByTestId('dec');
  const hex = utils.getByTestId('hex');
  const bin = utils.getByTestId('bin');
  return {
    screen,
    dec,
    hex,
    bin,
    ...utils,
  };
};

describe('NumberDisplay', () => {
  it('renders correctly', () => {
    const {screen, dec, hex, bin} = setup({screenIndex: 1});
    [screen, dec, hex, bin].forEach(el => expect(el).toBeInTheDocument());
  });

  it('returns the correct text for the screen', () => {
    const {screen, dec, hex, bin} = setup({screenIndex: 1});
    expect(screen.textContent).toBe('Screen # 001');
    expect(dec.textContent).toBe('Decimal: 196');
    expect(hex.textContent).toBe('Hexadecimal: C4');
    expect(bin.textContent).toBe('Binary: 11000100');
  });
});
