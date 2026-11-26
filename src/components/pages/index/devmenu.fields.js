import { DEFAULT_CONFIG } from '@js/config/game.defaults.js'

// Game-specific devmenu field groups, concatenated with CORE_FIELDS (texts/CTA/
// sound) in index.js. See src/js/config/devmenu.js in the core kit for the field
// shape ({ path, label, type, min/max/step, hint }).
//
// Deliberately file-only (edit public/config.json by hand):
// - game.spins.*.result / winLine — reel grids tied to the 5×3 / 3×3 layout
// - game.spinDuration / reelDelay / smallWinTime / bigWinTime / popupDelay —
//   timings, tuned by hand only
// - cta.target, assets.*, dev.* — plumbing

const SPIN_TYPES_HINT = 'smallwin | bigwin | loss'

const spinFields = (breakpoint, label) => DEFAULT_CONFIG.game.spins[breakpoint].map((spin, i) => [
	{ path: `game.spins.${breakpoint}.${i}.type`, label: `${label} #${i + 1}: тип`, type: 'text', hint: SPIN_TYPES_HINT },
	{ path: `game.spins.${breakpoint}.${i}.winAmount`, label: `${label} #${i + 1}: виграш`, type: 'number', min: 0, step: 1 }
]).flat()

export const GAME_FIELDS = [
	['Гра', [
		{ path: 'game.balance', label: 'Баланс', type: 'number', min: 0, step: 1 },
		{ path: 'game.bets', label: 'Ставки', type: 'list', hint: 'через кому, по зростанню' },
		{ path: 'game.betIndex', label: 'Стартова ставка (індекс)', type: 'number', min: 0, step: 1 },
		{ path: 'game.winAnimation', label: 'Анімація виграшу', type: 'text', hint: 'border | line' }
	]],
	['Джекпоти', [
		{ path: 'texts.jackpots.mega', label: 'Напис MEGA', type: 'text' },
		{ path: 'game.jackpots.mega', label: 'MEGA', type: 'number', min: 0, step: 1 },
		{ path: 'texts.jackpots.mini', label: 'Напис MINI', type: 'text' },
		{ path: 'game.jackpots.mini', label: 'MINI', type: 'number', min: 0, step: 1 }
	]],
	['Підписи меню', [
		{ path: 'texts.balanceLabel', label: 'Підпис балансу', type: 'text' },
		{ path: 'texts.status', label: 'Статус (центр)', type: 'text' },
		{ path: 'texts.betLabel', label: 'Підпис ставки', type: 'text' }
	]],
	['Спіни', [
		...spinFields('desktop', 'Desktop'),
		...spinFields('mobile', 'Mobile')
	]]
]
