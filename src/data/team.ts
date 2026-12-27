import {MAINTAINER_URL} from '../constants/links';

export type Rank = 'Manager' | 'Web Master' | 'Developer' | 'Helper';

export interface TeamMember {
  key: string;
  name: string;
  rank: Rank;
  link?: string;
  hasDog?: boolean;
}

export const rankColors: Record<Rank, string> = {
  'Manager': 'rank.manager',
  'Web Master': 'rank.webMaster',
  'Developer': 'rank.developer',
  'Helper': 'rank.helper',
};

export const team: TeamMember[] = [
  {key: 'fjuro', name: 'fjuro', rank: 'Manager'},
  {key: 'gggedr', name: 'Vladimír Urik', rank: 'Web Master', link: MAINTAINER_URL, hasDog: true},
  {key: 'zortik', name: 'zortik_official', rank: 'Developer', link: 'https://laby.net/@ZorTik'},
  {key: 'cybooo', name: 'cybooo', rank: 'Developer', link: 'https://cybo.dev/'},
  {key: 'onlyari', name: '_OnlyAri_', rank: 'Helper', link: 'https://laby.net/@_OnlyAri_'},
  {key: 'ajskjuu', name: 'ajskjuu', rank: 'Helper', link: 'https://laby.net/@iSquu'},
  {key: 'mirayi', name: 'Mirayi_', rank: 'Helper', link: 'https://laby.net/@Mirayi_'},
  {key: 'kolegadragan', name: 'kolegadragan', rank: 'Helper', link: 'https://github.com/VaclavKlima'},
  {key: 'cocowolffy', name: 'CocoWolffy', rank: 'Helper', link: 'https://laby.net/@CocoWolffy'},
];

export const findMember = (key: string) => team.find((member) => member.key === key);
