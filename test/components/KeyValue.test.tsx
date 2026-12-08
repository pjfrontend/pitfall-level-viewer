import {render} from '@testing-library/react';
import {KeyValue} from '../../src/components/KeyValue';

describe('KeyValue', () => {
  it('reads as "Label: value"', () => {
    const {getByTestId} = render(
      <KeyValue testId="row" label="Decimal" value="196" />
    );
    expect(getByTestId('row').textContent).toBe('Decimal: 196');
  });

  it('exposes the tone for styling', () => {
    const {getByTestId} = render(
      <KeyValue testId="row" label="Pit" value="x" tone="pit" />
    );
    expect(getByTestId('row')).toHaveAttribute('data-tone', 'pit');
  });
});
