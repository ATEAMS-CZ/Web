import {ADD_SERVER_URL} from '../constants/links';
import {servers} from '../data/servers';
import {loadImage} from '../utils/loadImage';
import {easeOut, easeOutBack, shrinkImage} from '../utils/pixelCanvas';
import {shuffle} from '../utils/shuffle';
import {HoverSceneLoader} from './hoverScene';

const LOGO_SIZE = 13;
const LOGO_GAP = 15;
const VISIBLE_COUNT = 3;
const HIDDEN_Y = 9;
const RISE = 16;

export const loadLogosScene: HoverSceneLoader = async () => {
  const images = await Promise.all(servers
      .filter(({url}) => url !== ADD_SERVER_URL)
      .map(({logo}) => loadImage(`/assets/servers/${logo}/logo.webp`)));
  const logos = images.map((image) => shrinkImage(image, LOGO_SIZE));
  let visible = logos.slice(0, VISIBLE_COUNT);

  return {
    restart: () => {
      visible = shuffle(logos).slice(0, VISIBLE_COUNT);
    },
    draw: (context, {time, progress, width}) => {
      visible.forEach((logo, index) => {
        const appearance = easeOutBack((time - index * 0.09) / 0.3) * easeOut(progress);
        const x = width / 2 + (index - (VISIBLE_COUNT - 1) / 2) * LOGO_GAP - logo.width / 2;
        const y = HIDDEN_Y - appearance * RISE + Math.sin(time * 3.4 + index * 1.4) * appearance + (LOGO_SIZE - logo.height) / 2;

        context.globalAlpha = easeOut(progress);
        context.drawImage(logo, Math.round(x), Math.round(y));
      });
      context.globalAlpha = 1;
    },
  };
};
