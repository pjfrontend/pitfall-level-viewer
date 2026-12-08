import {
  Tree0,
  Tree1,
  Tree2,
  Tree3,
  Wall_S,
  Wall_R,
  Wall_L,
  Gold,
  Silver,
  Money,
  Ring,
  Path1Hole,
  Path3Holes,
  PathCroc,
  PathSand,
  PathTar,
  Obs1Log,
  Obs2LogA,
  Obs2LogC,
  Obs3Log,
  ObsFire,
  ObsSnake,
} from '../images';
import {
  UNDERGROUND_SCORPION,
  UNDERGROUND_WALL_R,
  UNDERGROUND_WALL_L,
  TREASURE_GOLD,
  TREASURE_SILVER,
  TREASURE_MONEY,
  TREASURE_RING,
  OBSTACLE_NONE,
  OBSTACLE_2_A_LOGS,
  OBSTACLE_2_C_LOGS,
  OBSTACLE_R_LOG,
  OBSTACLE_3_R_LOGS,
  OBSTACLE_3_S_LOGS,
  OBSTACLE_FIRE,
  OBSTACLE_SNAKE,
  PIT_1_HOLE,
  PIT_3_HOLES,
  PIT_CROC,
  PIT_QUICK_VINE,
  PIT_SHIFT_QUICK,
  PIT_SHIFT_TAR,
  PIT_TAR_VINE,
  PIT_TREASURE,
  OBSTACLE_S_LOG,
} from '../state/constants';

type Sprite = HTMLImageElement;
type SpriteMap = Record<string, Sprite | null>;

/**
 * The sprite sheets were captured with a 1px near-white line along their top
 * row and left column. It is hidden when scaled down to a tiny canvas but
 * shows up at native size, so we skip that border when drawing.
 */
const SPRITE_BORDER = 1;

export const drawToCanvas = (img: Sprite, canvas: HTMLCanvasElement): void => {
  canvas
    .getContext('2d')
    ?.drawImage(
      img,
      SPRITE_BORDER,
      SPRITE_BORDER,
      img.width - SPRITE_BORDER,
      img.height - SPRITE_BORDER,
      0,
      0,
      canvas.width,
      canvas.height
    );
};

export const treePatterns: Sprite[] = [Tree0, Tree1, Tree2, Tree3];

export const underworldPatterns: SpriteMap = {
  [UNDERGROUND_SCORPION]: Wall_S,
  [UNDERGROUND_WALL_R]: Wall_R,
  [UNDERGROUND_WALL_L]: Wall_L,
};

export const pathObjectPatterns: SpriteMap = {
  [TREASURE_GOLD]: Gold,
  [TREASURE_SILVER]: Silver,
  [TREASURE_MONEY]: Money,
  [TREASURE_RING]: Ring,
  [OBSTACLE_NONE]: null,
  [OBSTACLE_R_LOG]: Obs1Log,
  [OBSTACLE_S_LOG]: Obs1Log,
  [OBSTACLE_2_A_LOGS]: Obs2LogA,
  [OBSTACLE_2_C_LOGS]: Obs2LogC,
  [OBSTACLE_3_R_LOGS]: Obs3Log,
  [OBSTACLE_3_S_LOGS]: Obs3Log,
  [OBSTACLE_FIRE]: ObsFire,
  [OBSTACLE_SNAKE]: ObsSnake,
};

export const pitTypePatterns: SpriteMap = {
  [PIT_1_HOLE]: Path1Hole,
  [PIT_3_HOLES]: Path3Holes,
  [PIT_CROC]: PathCroc,
  [PIT_QUICK_VINE]: PathSand,
  [PIT_SHIFT_QUICK]: PathSand,
  [PIT_SHIFT_TAR]: PathTar,
  [PIT_TAR_VINE]: PathTar,
  [PIT_TREASURE]: PathTar,
};
