import { DEFAULT_CONFIG as CORE_DEFAULTS } from '@js/config/defaults.js'

// Cash Fruits: Hold and Win — slot machine with scripted spins.
//
// Named game.defaults.js (not defaults.js) deliberately: the core kit already
// installs its own src/js/config/defaults.js at that exact path, so this file
// needs a different name to sit next to it without colliding.

// Core fields this game has no element for: there is no rotate-to-portrait
// overlay. Dropped here instead of editing the shared core defaults — see
// "No dead or hidden fields" in docs/config.md.
const { rotateNotice, ...CORE_TEXTS } = CORE_DEFAULTS.texts

export const DEAD_CORE_KEYS = {
	texts: ['rotateNotice']
}

export const DEFAULT_CONFIG = {
	...CORE_DEFAULTS,

	cta: {
		url: "#",
		target: "_self"
	},

	texts: {
		...CORE_TEXTS,
		// Label on the spin button.
		actionButton: "START",
		popupTitle: "Congratulations!",
		popupText: "Ready to continue playing?",
		ctaButton: "Download Now",
		balanceLabel: "FREEPLAY",
		// Centre plate of the top menu row.
		status: "FREEPLAY",
		betLabel: "BET",
		jackpots: {
			mega: "MEGA",
			mini: "MINI"
		}
	},

	game: {
		// Starting balance and the bet buttons (one button per entry; the arrows
		// step through them).
		balance: 1000,
		bets: [1, 5, 10, 20, 30],
		// Index into `bets` selected on load.
		betIndex: 0,

		// Values shown in the jackpot plates (display only).
		jackpots: {
			mega: 1000,
			mini: 100
		},

		// Win highlight style: 'border' (animated frame around each winning icon)
		// or 'line' (payline across the winning icons).
		winAnimation: "border",

		// Timings, ms.
		spinDuration: 3000,
		// Delay between successive reels starting/stopping.
		reelDelay: 100,
		smallWinTime: 1500,
		bigWinTime: 2000,
		// Pause between the last spin finishing and the popup.
		popupDelay: 1500,

		// Scripted spins, played in order; after the last one the popup opens.
		// type: 'smallwin' | 'bigwin' | 'loss'
		// winLine: the winning row (0–2) per column, null = no win in that column
		// result: per column, the 3 icons shown top-to-bottom (icon-1 … icon-8)
		// Desktop (wider than 767.98px) has 5 reels, mobile 3 — each has its own list.
		spins: {
			desktop: [
				{
					type: "loss",
					winAmount: 0,
					winLine: null,
					result: [
						[2, 4, 1],
						[3, 5, 2],
						[1, 7, 4],
						[6, 2, 5],
						[4, 1, 3]
					]
				},
				{
					type: "smallwin",
					winAmount: 50,
					winLine: [1, 2, 1, null, null],
					result: [
						[1, 3, 4],
						[7, 4, 3],
						[4, 3, 1],
						[2, 5, 4],
						[5, 6, 7]
					]
				},
				{
					type: "bigwin",
					winAmount: 150,
					winLine: [0, 0, 1, 2, 2],
					result: [
						[8, 4, 7],
						[8, 6, 2],
						[3, 8, 1],
						[1, 4, 8],
						[5, 3, 8]
					]
				}
			],
			mobile: [
				{
					type: "loss",
					winAmount: 0,
					winLine: null,
					result: [
						[4, 1, 7],
						[5, 2, 8],
						[7, 4, 3]
					]
				},
				{
					type: "smallwin",
					winAmount: 50,
					winLine: [1, 1, 1],
					result: [
						[2, 3, 5],
						[7, 3, 2],
						[4, 3, 8]
					]
				},
				{
					type: "bigwin",
					winAmount: 150,
					winLine: [2, 1, 1],
					result: [
						[8, 5, 7],
						[3, 8, 6],
						[6, 8, 4]
					]
				}
			]
		}
	},

	assets: {
		...CORE_DEFAULTS.assets,
		logo: "logo",
		// src/assets/img/bg.jpg
		background: "bg",
		sounds: {
			spin: "spin",
			win: "win"
		}
	}
}
