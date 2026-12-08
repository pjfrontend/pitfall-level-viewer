import {render} from '@testing-library/react';
import {StageDataPanelProps, StageDataPanel} from '../../src/components/StageDataPanel';
import {SCREEN_DATA_001} from '../../src/state/constants';

const setup = (props?: StageDataPanelProps) => {
  const utils = render(<StageDataPanel {...props} />);
  const pitType = utils.getByTestId('pit-type');
  const pathObj = utils.getByTestId('path-obj');
  const underworld = utils.getByTestId('underworld');
  const isVine = utils.getByTestId('is-vine');
  const treePattern = utils.getByTestId('tree-pat');
  return {
    pitType,
    pathObj,
    underworld,
    isVine,
    treePattern,
    ...utils,
  };
};

describe('StageDataPanel', () => {
  it('renders correctly', () => {
    const {pitType} = setup({stageData: SCREEN_DATA_001});
    expect(pitType).toBeInTheDocument();
  });

  it('falls back to screen 1 when no data is given', () => {
    const {pitType} = setup();
    expect(pitType.textContent).toBe('Pit Type: Hole with ladder');
  });

  it('returns the correct text for the screen', () => {
    const {pitType, pathObj, underworld, isVine, treePattern} = setup({
      stageData: SCREEN_DATA_001,
    });
    expect(pitType.textContent).toBe('Pit Type: Hole with ladder');
    expect(pathObj.textContent).toBe('Path Objects: 1 stationary log');
    expect(underworld.textContent).toBe('Underworld: Wall on the right');
    expect(isVine.textContent).toBe('Vine: false');
    expect(treePattern.textContent).toBe('Tree Pattern: 3');
  });
});
