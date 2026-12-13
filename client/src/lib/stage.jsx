//React modules
import PropTypes from 'prop-types';
import React from 'react';

// The screens are laid out for a 1280x720 window. The stage scales the whole UI to fit
// the real window, so a maximized or full-screen window (at any display scaling) shows
// the same layout, only bigger. Extra width or height goes to the stage, not to blank
// borders, so wide screens still fill edge to edge.
const BASE_WIDTH = 1280;
const BASE_HEIGHT = 720;

const measure = () => {
	const scale = Math.max(1, Math.min(window.innerWidth / BASE_WIDTH, window.innerHeight / BASE_HEIGHT));
	return { scale, width: window.innerWidth / scale, height: window.innerHeight / scale };
};

const Stage = ({ children }) => {
	const [size, setSize] = React.useState(measure);

	React.useEffect(() => {
		const onResize = () => setSize(measure());
		window.addEventListener('resize', onResize);
		return () => window.removeEventListener('resize', onResize);
	}, []);

	return (
		<div
			id='stage'
			style={{
				width: size.width,
				height: size.height,
				transform: `scale(${size.scale})`,
				transformOrigin: '0 0',
			}}
		>
			{children}
		</div>
	);
};

Stage.propTypes = {
	children: PropTypes.node.isRequired,
};

export default Stage;
