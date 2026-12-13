//React modules
import PropTypes from 'prop-types';
import React from 'react';

//Hero position
import { HERO_CENTER_Y } from '@/shared/hero/geometry.js';

// Paints its parent's background with a round bite taken out around the hero ring,
// plus a 1px line along the parent's straight edge (top or bottom) that turns and
// follows the curve. Drawn as SVG so the curve is smooth (anti-aliased) on every
// display, and the line and the cut come from the same circle, so they always meet.
// The parent needs position: relative and a transparent background.
const CurveCut = ({ radius, edge, fill = 'var(--bg2)', line = 'var(--line-hi)' }) => {
	const ref = React.useRef(null);
	const id = React.useId().replace(/:/g, '');
	const [box, setBox] = React.useState(null);

	React.useLayoutEffect(() => {
		const svg = ref.current;
		const measure = () => {
			// Layout position, not getBoundingClientRect: screens slide in with transforms,
			// and the cut should move with the element rather than be measured mid-slide.
			// (SVG elements have no offsetTop, so start from the parent, which it fills.)
			let left = 0;
			let top = 0;
			for (let node = svg.parentElement; node; node = node.offsetParent) {
				left += node.offsetLeft;
				top += node.offsetTop;
			}
			const next = {
				width: svg.parentElement.clientWidth,
				height: svg.parentElement.clientHeight,
				cx: document.documentElement.clientWidth / 2 - left,
				cy: HERO_CENTER_Y - top,
			};
			setBox(prev => (prev && Object.keys(next).every(key => prev[key] === next[key]) ? prev : next));
		};
		// The cut depends on where this element sits in the window, which can change
		// without its size changing (screen transitions, panes above it growing), so
		// re-measure on layout, animation and resize events.
		measure();
		const frame = requestAnimationFrame(measure);
		const observer = new ResizeObserver(measure);
		observer.observe(svg.parentElement);
		observer.observe(document.body);
		// Screen transitions move panes by swapping classes, which fires no event here.
		const mutations = new MutationObserver(measure);
		mutations.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
		const events = ['resize', 'animationend', 'transitionend'];
		events.forEach(name => window.addEventListener(name, measure, true));
		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
			mutations.disconnect();
			events.forEach(name => window.removeEventListener(name, measure, true));
		};
	}, []);

	let content = null;
	if (box) {
		const { width: w, height: h, cx, cy } = box;
		const circle = r => `M${cx - r},${cy} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;
		const y = edge === 'top' ? 0.5 : h - 0.5;
		content = (
			<>
				<defs>
					<mask id={`cut-${id}`} maskUnits='userSpaceOnUse' x='0' y='0' width={w} height={h}>
						<rect width={w} height={h} fill='#fff' />
						<path d={circle(radius)} fill='#000' />
					</mask>
				</defs>
				<path d={`M0,0 H${w} V${h} H0 Z ${circle(radius)}`} fillRule='evenodd' style={{ fill }} />
				<line x1='0' x2={w} y1={y} y2={y} mask={`url(#cut-${id})`} style={{ stroke: line }} strokeWidth='1' />
				<path d={circle(radius + 0.5)} fill='none' style={{ stroke: line }} strokeWidth='1' />
			</>
		);
	}

	return (
		<svg
			ref={ref}
			aria-hidden='true'
			width={box ? box.width : 0}
			height={box ? box.height : 0}
			style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: -1, pointerEvents: 'none' }}
		>
			{content}
		</svg>
	);
};

CurveCut.propTypes = {
	edge: PropTypes.oneOf(['top', 'bottom']).isRequired,
	fill: PropTypes.string,
	line: PropTypes.string,
	radius: PropTypes.number.isRequired,
};

export default CurveCut;
