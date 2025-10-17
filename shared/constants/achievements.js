// @flow

export const ACHIEVEMENTS = [
  {
    id: 'speed_demon',
    name: 'Speed Demon',
    description: 'Win in under 2 minutes',
    icon: '⚡',
  },
  {
    id: 'comeback_king',
    name: 'Comeback King',
    description: 'Win after being 50+ points behind',
    icon: '👑',
  },
  {
    id: 'perfectionist',
    name: 'Perfectionist',
    description: 'Clear 10 Tetrises in one game',
    icon: '💎',
  },
  {
    id: 'destroyer',
    name: 'Destroyer',
    description: 'Send 100+ blocks to opponent',
    icon: '💣',
  },
  {
    id: 'survivor',
    name: 'Survivor',
    description: 'Win with grid 80%+ full',
    icon: '🛡️',
  },
  {
    id: 'combo_master',
    name: 'Combo Master',
    description: 'Reach a 5x combo',
    icon: '🔥',
  },
  {
    id: 'first_win',
    name: 'First Victory',
    description: 'Win your first game',
    icon: '🎉',
  },
  {
    id: 'centurion',
    name: 'Centurion',
    description: 'Score 100,000 points in a single game',
    icon: '💯',
  },
];

export function getAchievementById(id: string) {
  return ACHIEVEMENTS.find(a => a.id === id);
}
