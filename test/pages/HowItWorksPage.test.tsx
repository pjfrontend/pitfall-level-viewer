import {render} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import {HowItWorksPage} from '../../src/pages/HowItWorksPage';

describe('HowItWorksPage', () => {
  it('explains the generator and tallies all 255 screens', () => {
    const {getByRole, container} = render(
      <MemoryRouter>
        <HowItWorksPage />
      </MemoryRouter>
    );
    expect(getByRole('heading', {level: 1}).textContent).toContain('one byte');
    const pitTable = container.querySelector('table') as HTMLTableElement;
    const counts = Array.from(
      pitTable.querySelectorAll('tbody tr td:last-child')
    ).map(td => Number(td.textContent));
    expect(counts).toHaveLength(8);
    expect(counts.reduce((a, b) => a + b, 0)).toBe(255);
  });
});
