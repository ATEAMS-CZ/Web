import {RefObject, useEffect, useRef} from 'react';
import {HOVER_MARGIN, HoverScene, HoverSceneLoader} from '../scenes/hoverScene';
import {PIXEL_SIZE} from '../utils/pixelCanvas';

const DESKTOP_QUERY = '(min-width: 62em) and (hover: hover)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const FRAME_DURATION = 40;
const OPEN_DURATION = 0.28;
const CLOSE_DURATION = 0.16;
const STILL_TIME = 1;

export const useHoverScene = (ref: RefObject<HTMLCanvasElement>, load: HoverSceneLoader, isActive: boolean) => {
  const scene = useRef<HoverScene>();
  const state = useRef({time: 0, progress: 0});

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    if (isActive ? !window.matchMedia(DESKTOP_QUERY).matches : state.current.progress === 0) return;

    const isStill = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    let frame = 0;
    let isCancelled = false;

    const draw = (hoverScene: HoverScene) => {
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      if (state.current.progress === 0) return;

      context.imageSmoothingEnabled = false;
      context.translate(HOVER_MARGIN.x, HOVER_MARGIN.top);
      hoverScene.draw(context, {...state.current, width: canvas.width - 2 * HOVER_MARGIN.x});
    };

    const start = async () => {
      const hoverScene = scene.current ?? await load();
      scene.current = hoverScene;
      if (isCancelled) return;

      if (isActive) {
        canvas.width = Math.round(canvas.clientWidth / PIXEL_SIZE);
        canvas.height = Math.round(canvas.clientHeight / PIXEL_SIZE);
        state.current = {time: 0, progress: 0};
        hoverScene.restart();
      }

      if (isStill) {
        state.current = {time: STILL_TIME, progress: isActive ? 1 : 0};
        draw(hoverScene);
        return;
      }

      let last = performance.now();
      const tick = (now: number) => {
        const elapsed = now - last;
        if (elapsed >= FRAME_DURATION) {
          const delta = Math.min(elapsed, 100) / 1000;
          const change = isActive ? delta / OPEN_DURATION : -delta / CLOSE_DURATION;
          last = now;
          state.current.time += delta;
          state.current.progress = Math.max(0, Math.min(1, state.current.progress + change));
          draw(hoverScene);
        }
        if (isActive || state.current.progress > 0) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    };

    start().catch(() => undefined);

    return () => {
      isCancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [ref, load, isActive]);
};
