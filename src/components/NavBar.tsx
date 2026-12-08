import React from 'react';
import {NavLink} from 'react-router-dom';
import './NavBar.css';

export const NAV_ITEMS = [
  {to: '/', label: 'Explorer'},
  {to: '/lab', label: 'LFSR Lab'},
  {to: '/how-it-works', label: 'How it works'},
] as const;

export const NavBar = (): JSX.Element => (
  <header className="navbar">
    <NavLink to="/" className="navbar-brand" aria-label="Pitfall! LFSR Explorer home">
      <span className="navbar-logo" aria-hidden="true">
        ▞▚
      </span>
      <span>
        PITFALL<span className="navbar-bang">!</span>
        <small>LFSR EXPLORER</small>
      </span>
    </NavLink>
    <nav className="navbar-links" aria-label="Main">
      {NAV_ITEMS.map(item => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({isActive}) =>
            isActive ? 'navbar-link is-active' : 'navbar-link'
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  </header>
);
