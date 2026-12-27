import {RefObject, useEffect, useRef} from 'react';
import {createStriderScene, SCENE_HEIGHT, SCENE_PADDING} from '../scenes/striderScene';
import {loadImage} from '../utils/loadImage';
import {PIXEL_SIZE} from '../utils/pixelCanvas';
import {useInView} from './useInView';

const LAVA_URL = '/assets/textures/lava-strip.webp';
const FRAME_DURATION = 70;
const SPEED = {calm: 7, active: 17};
const EMBERS = {calm: 6, active: 13};
const STILL_STATE = {time: 1, travel: 24, embers: 0};

export const useStriderScene = (ref: RefObject<HTMLCanvasElement>, isActive: boolean) => {
  const isVisible = useInView(ref, '0px');
  const mood = useRef<'calm' | 'active'>('calm');
  const state = useRef({time: 0, travel: 0});

  useEffect(() => {
    mood.current = isActive ? 'active' : 'calm';
  }, [isActive]);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!isVisible || !canvas || !context) return;

    let frame = 0;
    let isCancelled = false;

    const start = async () => {
      const lava = await loadImage(LAVA_URL);
      if (isCancelled) return;

      const getWidth = () => Math.round(canvas.clientWidth / PIXEL_SIZE);
      const prepare = () => {
        canvas.width = getWidth();
        canvas.height = SCENE_HEIGHT + 2 * SCENE_PADDING;
        return createStriderScene(context, canvas.width - 2 * SCENE_PADDING, lava);
      };
      let draw = prepare();

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        draw(STILL_STATE);
        return;
      }

      let last = performance.now();
      const tick = (now: number) => {
        frame = window.requestAnimationFrame(tick);
        if (now - last < FRAME_DURATION) return;

        const delta = Math.min(now - last, 200) / 1000;
        last = now;
        if (canvas.width !== getWidth()) draw = prepare();
        state.current.time += delta;
        state.current.travel += delta * SPEED[mood.current];
        draw({...state.current, embers: EMBERS[mood.current]});
      };

      draw({...state.current, embers: EMBERS[mood.current]});
      frame = window.requestAnimationFrame(tick);
    };

    start().catch(() => undefined);

    return () => {
      isCancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [ref, isVisible]);
};
