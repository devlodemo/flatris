export const WELL_ROWS = 20;
export const WELL_COLS = 10;
export const DROP_FRAMES_DEFAULT = 48; // 1 row in less than a second
export const DROP_FRAMES_DECREMENT = 1.5;
export const DROP_FRAMES_ACCELERATED = 1; // 60 rows per second
export const LINE_CLEAR_BONUSES = [100, 300, 500, 800];

// Combo system
export const COMBO_MULTIPLIERS = [1, 1.2, 1.5, 2, 2.5, 3]; // multiplier per consecutive clears
export const COMBO_MESSAGES = ['', 'Nice!', 'Great!', 'Awesome!', 'Amazing!', 'LEGENDARY!'];

// Power-up chances (percentage)
export const POWER_UP_CHANCE = 0.15; // 15% chance on 3+ line clears
