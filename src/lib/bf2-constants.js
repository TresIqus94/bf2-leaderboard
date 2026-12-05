export const RANKS = {
  0: 'Private',
  1: 'Private First Class',
  2: 'Lance Corporal',
  3: 'Corporal',
  4: 'Sergeant',
  5: 'Staff Sergeant',
  6: 'Gunnery Sergeant',
  7: 'Master Sergeant',
  8: 'First Sergeant',
  9: 'Master Gunnery Sergeant',
  10: 'Sergeant Major',
  11: 'Sergeant Major of the Corps',
  12: '2nd Lieutenant',
  13: '1st Lieutenant',
  14: 'Captain',
  15: 'Major',
  16: 'Lieutenant Colonel',
  17: 'Colonel',
  18: 'Brigadier General',
  19: 'Major General',
  20: 'Lieutenant General',
  21: 'General',
};

export const RANK_REQUIREMENTS = {
  0: { score: 0, note: 'Starting Rank' },
  1: { score: 150, note: '150 Global Score' },
  2: { score: 500, note: '500 Global Score' },
  3: { score: 800, note: '800 Global Score' },
  4: { score: 2500, note: '2,500 Global Score' },
  5: { score: 5000, note: '5,000 Global Score' },
  6: { score: 8000, note: '8,000 Global Score' },
  7: { score: 20000, note: '20,000 Global Score' },
  8: { score: 20000, note: '20,000 Score + All Basic Combat Badges' },
  9: { score: 50000, note: '50,000 Global Score' },
  10: { score: 50000, note: '50,000 Score + All Veteran Combat Badges' },
  11: { score: 50000, note: '50,000 Score + Sergeant Major + Special Merit' },
  12: { score: 60000, note: '60,000 Global Score' },
  13: { score: 75000, note: '75,000 Global Score' },
  14: { score: 90000, note: '90,000 Global Score' },
  15: { score: 115000, note: '115,000 Global Score' },
  16: { score: 125000, note: '125,000 Global Score' },
  17: { score: 150000, note: '150,000 Global Score' },
  18: { score: 180000, note: '180,000 Score + All Expert Badges + 1,080h' },
  19: { score: 180000, note: '180,000 Score + Brigadier General + 1,440h' },
  20: { score: 200000, note: '200,000 Score + Major General + 1,440h' },
  21: { score: 200000, note: 'Highest Monthly Lieutenant General' },
};

export const WEAPON_LABELS = [
  'Assault Rifle',
  'Grenade Launcher',
  'Carbine',
  'Light Machine Gun',
  'Sniper Rifle',
  'Pistol',
  'AT / AA',
  'Submachine Gun',
  'Shotgun',
];

export const KIT_LABELS = [
  'Anti-Tank',
  'Assault',
  'Engineer',
  'Medic',
  'Special Forces',
  'Support',
  'Sniper',
];

export const VEHICLE_LABELS = [
  'Armor',
  'Aviator (Jet)',
  'Air Defense',
  'Helicopter',
  'Transport',
  'Artillery',
  'Ground Defense',
];

export const ARMY_LABELS = [
  'USMC',
  'MEC',
  'PLA',
  'US Navy SEALs',
  'SAS',
  'Spetsnaz',
  'MECSF',
  'Rebel Forces',
  'Insurgent Forces',
  'European Union',
];

export function formatPlaytime(seconds = 0) {
  const hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  return `${hrs}:${mins}:${secs}`;
}
