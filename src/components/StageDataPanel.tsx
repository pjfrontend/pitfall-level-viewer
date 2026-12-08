import React from 'react';
import {
  getPitType,
  getPathObject,
  getUnderworld,
  getVine,
  getTreePattern,
} from '../helpers/ScreenAnalyser';
import {SCREEN_DATA_001} from '../state/constants';
import {KeyValue} from './KeyValue';

export interface StageDataPanelProps {
  stageData?: number;
}

export const StageDataPanel = ({
  stageData = SCREEN_DATA_001,
}: StageDataPanelProps): JSX.Element => {
  return (
    <div className="stage-data">
      <KeyValue
        testId="pit-type"
        label="Pit Type"
        tone="pit"
        value={getPitType(stageData)}
      />
      <KeyValue
        testId="path-obj"
        label="Path Objects"
        tone="object"
        value={getPathObject(stageData)}
      />
      <KeyValue
        testId="underworld"
        label="Underworld"
        value={getUnderworld(stageData)}
      />
      <KeyValue
        testId="is-vine"
        label="Vine"
        value={`${getVine(stageData)}`}
      />
      <KeyValue
        testId="tree-pat"
        label="Tree Pattern"
        tone="tree"
        value={getTreePattern(stageData)}
      />
    </div>
  );
};
