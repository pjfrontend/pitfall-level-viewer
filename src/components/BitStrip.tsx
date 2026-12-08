import React from 'react';
import {LfsrWidth, toBits} from '../helpers/Lfsr';
import {BIT_FIELDS} from '../state/constants';
import './BitStrip.css';

export interface BitStripProps {
  value: number;
  width?: LfsrWidth;
  /** Colour the 8 bits by what they control on screen (Pitfall bytes). */
  showFields?: boolean;
  /** Bit indices (0 = least significant) to mark as LFSR taps. */
  tapBits?: readonly number[];
}

export const BitStrip = ({
  value,
  width = 8,
  showFields = false,
  tapBits = [],
}: BitStripProps): JSX.Element => {
  const bits = toBits(value, width);
  const bitIndex = (position: number) => width - 1 - position;

  const renderBit = (position: number) => {
    const index = bitIndex(position);
    return (
      <span
        key={index}
        className="bit"
        data-testid={`bit-${index}`}
        data-on={bits[position]}
        data-tap={tapBits.includes(index) || undefined}
      >
        <span className="bit-value">{bits[position]}</span>
        <span className="bit-index">{index}</span>
      </span>
    );
  };

  if (showFields && width === 8) {
    return (
      <div className="bit-strip" role="group" aria-label="Screen byte, by field">
        {BIT_FIELDS.map(field => {
          const positions = bits
            .map((_, position) => position)
            .filter(
              position =>
                bitIndex(position) <= field.from &&
                bitIndex(position) >= field.to
            );
          const slice = positions.map(p => bits[p]).join('');
          return (
            <div
              key={field.id}
              className="bit-group"
              data-field={field.id}
              data-testid={`field-${field.id}`}
            >
              <div className="bit-row">{positions.map(renderBit)}</div>
              <div className="bit-caption">
                <strong>{field.label}</strong>
                <code>{slice}</code>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className="bit-strip"
      role="group"
      aria-label={`${width} bit register`}
      data-width={width}
    >
      <div className="bit-group">
        <div className="bit-row">
          {bits.map((_, position) => renderBit(position))}
        </div>
      </div>
    </div>
  );
};
