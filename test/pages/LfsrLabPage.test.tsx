import {fireEvent, render} from '@testing-library/react';
import {LfsrLabPage} from '../../src/pages/LfsrLabPage';

describe('LfsrLabPage', () => {
  it('steps forward and back from the Pitfall seed', () => {
    const {getByText, getByTestId} = render(<LfsrLabPage />);
    expect(getByTestId('bit-7')).toHaveAttribute('data-on', '1');
    fireEvent.click(getByText('Forward >'));
    expect(getByTestId('lab-steps').textContent).toBe('Steps from seed: 1');
    expect(getByTestId('bit-0')).toHaveAttribute('data-on', '1'); // 0x89
    fireEvent.click(getByText('< Back'));
    expect(getByTestId('lab-steps').textContent).toBe('Steps from seed: 0');
  });

  it('measures the 8 bit period live and verifies reversibility', () => {
    const {getByTestId} = render(<LfsrLabPage />);
    expect(getByTestId('period-note').textContent).toContain('255');
    expect(getByTestId('roundtrip').textContent).toContain('✓');
  });

  it('switches width', () => {
    const {getByRole, container, getByTestId} = render(<LfsrLabPage />);
    fireEvent.click(getByRole('tab', {name: '32 bit'}));
    expect(container.querySelectorAll('.bit')).toHaveLength(32);
    expect(getByTestId('period-note').textContent).toContain('2³² − 1');
  });
});
