import {Context} from '../utils/pixelCanvas';

export const HOVER_MARGIN = {x: 40, top: 14, bottom: 26};

export interface HoverFrame {
  time: number;
  progress: number;
  width: number;
}

export interface HoverScene {
  restart: () => void;
  draw: (context: Context, frame: HoverFrame) => void;
}

export type HoverSceneLoader = () => Promise<HoverScene>;
