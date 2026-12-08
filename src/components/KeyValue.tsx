import React from 'react';
import './KeyValue.css';

export interface KeyValueProps {
  label: string;
  value: React.ReactNode;
  testId?: string;
  /** Colours the value to match a field of the screen byte. */
  tone?: 'tree' | 'pit' | 'object' | 'tap';
}

/** One "Label: value" row. textContent always reads "Label: value". */
export const KeyValue = ({
  label,
  value,
  testId,
  tone,
}: KeyValueProps): JSX.Element => (
  <p className="kv" data-testid={testId} data-tone={tone}>
    <span className="kv-k">{label}:</span> <span className="kv-v">{value}</span>
  </p>
);
