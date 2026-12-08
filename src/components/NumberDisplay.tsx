import React from 'react';
import {formatDec, formatHex, formatBin} from '../helpers/NumberFormatter';
import {getScreenDataByIndex} from '../helpers/PitfallAlgo';
import {KeyValue} from './KeyValue';
import './NumberDisplay.css';

export interface NumberDisplayProps {
  screenIndex: number;
}

export const NumberDisplay = ({
  screenIndex,
}: NumberDisplayProps): JSX.Element => {
  const stageData = getScreenDataByIndex(screenIndex);
  return (
    <div className="number-display">
      <p data-testid="scr" className="screen-title">
        Screen # {formatDec(screenIndex)}
      </p>
      <KeyValue
        testId="dec"
        label="Decimal"
        value={formatDec(stageData)}
      />
      <KeyValue
        testId="hex"
        label="Hexadecimal"
        value={formatHex(stageData)}
      />
      <KeyValue testId="bin" label="Binary" value={formatBin(stageData)} />
    </div>
  );
};
