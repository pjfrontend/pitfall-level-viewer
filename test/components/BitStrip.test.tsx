import {render} from '@testing-library/react';
import {BitStrip} from '../../src/components/BitStrip';

describe('BitStrip', () => {
  it('renders one cell per bit, msb first', () => {
    const {getByTestId, container} = render(<BitStrip value={0xc4} />);
    expect(container.querySelectorAll('.bit')).toHaveLength(8);
    expect(getByTestId('bit-7')).toHaveAttribute('data-on', '1');
    expect(getByTestId('bit-6')).toHaveAttribute('data-on', '1');
    expect(getByTestId('bit-5')).toHaveAttribute('data-on', '0');
    expect(getByTestId('bit-2')).toHaveAttribute('data-on', '1');
  });

  it('groups bits into the three Pitfall fields', () => {
    const {getByTestId} = render(<BitStrip value={0xc4} showFields />);
    expect(getByTestId('field-tree').textContent).toContain('11');
    expect(getByTestId('field-pit').textContent).toContain('000');
    expect(getByTestId('field-object').textContent).toContain('100');
  });

  it('marks tap bits', () => {
    const {getByTestId} = render(<BitStrip value={0} tapBits={[7, 5]} />);
    expect(getByTestId('bit-7')).toHaveAttribute('data-tap');
    expect(getByTestId('bit-5')).toHaveAttribute('data-tap');
    expect(getByTestId('bit-6')).not.toHaveAttribute('data-tap');
  });

  it('supports wider registers', () => {
    const {container} = render(<BitStrip value={1} width={32} />);
    expect(container.querySelectorAll('.bit')).toHaveLength(32);
  });
});
