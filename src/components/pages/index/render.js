import { imageUrl } from '@js/config/assets.js'

// textContent rather than innerText: these are plain labels, and innerText is
// rendering-dependent (it reads back empty inside a hidden element).
const setText = (selector, value) => {
	document.querySelectorAll(selector).forEach(element => {
		if (typeof value === 'string') element.textContent = value
	})
}

const setImage = (selector, value, fallbackKey) => {
	const url = imageUrl(value, fallbackKey)
	document.querySelectorAll(selector).forEach(element => {
		if (url && element.getAttribute('src') !== url) element.src = url
	})
}

// One button per configured bet. Rebuilt only when the ladder actually changed,
// so repeated renders leave the existing buttons alone. The `active` class is
// game state — SlotMachine.updateBetButtonsUI() sets it.
function renderBets(bets) {
	const wrap = document.querySelector('.menu__bets')
	if (!wrap) return

	const labels = bets.map(String)
	const current = [...wrap.querySelectorAll('.menu__bet-btn')].map(button => button.textContent.trim())
	if (current.length === labels.length && current.every((label, i) => label === labels[i])) return

	wrap.replaceChildren(...labels.map(label => {
		const button = document.createElement('button')
		button.type = 'button'
		button.className = 'menu__bet-btn'
		button.textContent = label
		return button
	}))
}

/**
 * Applies the static part of the config to the page: art, labels, jackpot
 * plates, bet buttons, popup and CTA. Safe to call repeatedly — the dev watcher
 * re-runs it on every config.json edit. Balance / current bet are game state
 * and are drawn by SlotMachine.updateUI() instead.
 */
export function renderLanding(config) {
	const { game, assets, texts, cta } = config

	setImage('.game__logo img', assets.logo, 'logo')

	// Only the image — position/size/colour stay in index.scss (.page).
	const page = document.querySelector('.page')
	const background = imageUrl(assets.background, 'bg')
	if (page && background) page.style.backgroundImage = `url("${background}")`

	for (const key of Object.keys(game.jackpots)) {
		setText(`.jackpot--${key} .jackpot__label`, texts.jackpots?.[key])
		setText(`.jackpot--${key} .jackpot__value`, String(game.jackpots[key]))
	}

	setText('.menu__balance-label', texts.balanceLabel)
	setText('.menu__status', texts.status)
	setText('.menu__bet-label', texts.betLabel)
	setText('.menu__button-spin .menu__btn-text', texts.actionButton)

	renderBets(game.bets)

	setText('.popup__title', texts.popupTitle)
	setText('.popup__text', texts.popupText)
	setText('.popup .cta-button', texts.ctaButton)

	document.querySelectorAll('.popup .cta-button').forEach(button => {
		button.href = cta.url
		button.target = cta.target
		if (cta.target === '_blank') button.rel = 'noopener'
		else button.removeAttribute('rel')
	})
}
