import React from 'react';
import './AtariButton.css';

export interface AtariButtonProps {
  label?: string;
  onClick?: () => void;
  disabled?: boolean;
  active?: boolean;
}

export const AtariButton = ({
  label,
  onClick = () => {},
  disabled = false,
  active = false,
}: AtariButtonProps): JSX.Element => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active || undefined}
      data-testid="btn"
      className={active ? 'atari-button is-active' : 'atari-button'}
    >
      <span data-testid="txt">{label}</span>
    </button>
  );
};
