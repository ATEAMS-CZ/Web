import {ADD_SERVER_URL} from '../constants/links';

export interface ServerItem {
  name: string;
  url: string;
  logo: string;
}

export const servers: ServerItem[] = [
  {name: 'Trenend', url: 'https://trenend.eu/', logo: 'trenend'},
  {name: 'BasicLand', url: 'https://basicland.cz/', logo: 'basicland'},
  {name: 'Minicraft', url: 'https://minicraft.cz/', logo: 'minicraft'},
  {name: 'KastrolCraft', url: 'https://kastrolcraft.cz/', logo: 'kastrolcraft'},
  {name: 'Mythara', url: 'https://mythara.cz/', logo: 'mythara'},
  {name: 'Czech-Survival', url: 'https://czech-survival.cz/', logo: 'czech-survival'},
  {name: 'MineHub', url: 'https://minehub.cz/', logo: 'minehub'},
  {name: 'Přidat server', url: ADD_SERVER_URL, logo: 'add'},
];
