/**
 * Svelte action: runs `callback` on a right-click (desktop) or a long press
 * (touch screens, where there is no right-click and iOS never fires
 * `contextmenu`).
 *
 * @param {HTMLElement} node
 * @param {() => void} callback
 */
export function secondaryPress(node, callback) {
	const HOLD_MS = 500;
	const MOVE_TOLERANCE = 10;

	/** @type {ReturnType<typeof setTimeout> | undefined} */
	let timer;
	let startX = 0;
	let startY = 0;
	// when a long press last fired, so the contextmenu event Android sends for
	// the same gesture doesn't trigger the callback a second time
	let firedAt = 0;

	const cancel = () => clearTimeout(timer);

	/** @param {TouchEvent} e */
	function onTouchStart(e) {
		cancel();
		if (e.touches.length !== 1) return;
		startX = e.touches[0].clientX;
		startY = e.touches[0].clientY;
		timer = setTimeout(() => {
			firedAt = Date.now();
			// swallow the click that follows lifting the finger
			node.addEventListener('click', swallow, { capture: true, once: true });
			setTimeout(() => node.removeEventListener('click', swallow, { capture: true }), 800);
			callback();
		}, HOLD_MS);
	}

	/** @param {TouchEvent} e */
	function onTouchMove(e) {
		const t = e.touches[0];
		if (Math.hypot(t.clientX - startX, t.clientY - startY) > MOVE_TOLERANCE) cancel();
	}

	/** @param {Event} e */
	function swallow(e) {
		e.preventDefault();
		e.stopPropagation();
	}

	/** @param {MouseEvent} e */
	function onContextMenu(e) {
		e.preventDefault();
		cancel();
		if (Date.now() - firedAt < 1000) return;
		callback();
	}

	node.style.setProperty('-webkit-touch-callout', 'none');
	node.style.setProperty('-webkit-user-select', 'none');
	node.style.userSelect = 'none';

	node.addEventListener('touchstart', onTouchStart, { passive: true });
	node.addEventListener('touchmove', onTouchMove, { passive: true });
	node.addEventListener('touchend', cancel);
	node.addEventListener('touchcancel', cancel);
	node.addEventListener('contextmenu', onContextMenu);

	return {
		/** @param {() => void} next */
		update(next) {
			callback = next;
		},
		destroy() {
			cancel();
			node.removeEventListener('touchstart', onTouchStart);
			node.removeEventListener('touchmove', onTouchMove);
			node.removeEventListener('touchend', cancel);
			node.removeEventListener('touchcancel', cancel);
			node.removeEventListener('contextmenu', onContextMenu);
		}
	};
}
