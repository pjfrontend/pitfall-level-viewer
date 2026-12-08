import {render} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import {NavBar, NAV_ITEMS} from '../../src/components/NavBar';

describe('NavBar', () => {
  it('links to every page and marks the current one', () => {
    const {getByRole} = render(
      <MemoryRouter initialEntries={['/lab']}>
        <NavBar />
      </MemoryRouter>
    );
    NAV_ITEMS.forEach(item =>
      expect(getByRole('link', {name: item.label})).toBeInTheDocument()
    );
    expect(getByRole('link', {name: 'LFSR Lab'})).toHaveClass('is-active');
    expect(getByRole('link', {name: 'Explorer'})).not.toHaveClass('is-active');
  });
});
