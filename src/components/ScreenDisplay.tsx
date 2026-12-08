import React, {useRef, useEffect} from 'react';
import {getScreenDataByIndex} from '../helpers/PitfallAlgo';
import {ScreenBG, Vine} from '../images';
import {whenLoaded} from '../images/helper';
import {
  getTreePattern,
  getUnderworld,
  getVine,
  getPathObject,
  getPitType,
} from '../helpers/ScreenAnalyser';
import {
  drawToCanvas,
  treePatterns,
  underworldPatterns,
  pathObjectPatterns,
  pitTypePatterns,
} from '../helpers/CanvasHelpers';
import './ScreenDisplay.css';

/** Native size of the sprite sheets. Drawing 1:1 keeps the pixels crisp. */
const SCREEN_WIDTH = 1152;
const SCREEN_HEIGHT = 684;

export interface ScreenDisplayProps {
  screenIndex: number;
}

export const ScreenDisplay = ({
  screenIndex,
}: ScreenDisplayProps): JSX.Element => {
  const stageData = getScreenDataByIndex(screenIndex);
  const treeIndex = getTreePattern(stageData);
  const underworldType = getUnderworld(stageData);
  const isVine = getVine(stageData);
  const objImage = pathObjectPatterns[getPathObject(stageData)];
  const pitType = getPitType(stageData);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const layers = [
      ScreenBG,
      treePatterns[treeIndex],
      pitTypePatterns[pitType],
      underworldPatterns[underworldType],
      objImage,
      isVine ? Vine : null,
    ].filter((layer): layer is HTMLImageElement => !!layer);

    let cancelled = false;
    Promise.all(layers.map(whenLoaded)).then(() => {
      if (cancelled) {
        return;
      }
      layers.forEach(layer => drawToCanvas(layer, canvas));
    });
    return () => {
      cancelled = true;
    };
  }, [screenIndex]);

  return (
    <div className="crt">
      <canvas
        ref={canvasRef}
        width={SCREEN_WIDTH}
        height={SCREEN_HEIGHT}
        aria-label={`Pitfall! screen ${screenIndex}`}
        role="img"
      >
        Your browser does not support the HTML5 canvas tag.
      </canvas>
    </div>
  );
};
