//React modules
import PropTypes from 'prop-types';
import React from 'react';

// Measures the box it sits in and passes its width and height to children,
// re-measuring whenever the window or a pane resizes.
const AutoSize = ({ children }) => {
	const ref = React.useRef(null);
	const [size, setSize] = React.useState({ width: 0, height: 0 });

	React.useLayoutEffect(() => {
		const node = ref.current;
		const observer = new ResizeObserver(([entry]) => {
			const { width, height } = entry.contentRect;
			setSize(prev => (prev.width === width && prev.height === height ? prev : { width, height }));
		});
		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	return (
		<div ref={ref} style={{ position: 'absolute', inset: 0 }}>
			{size.width > 0 && size.height > 0 && children(size)}
		</div>
	);
};

AutoSize.propTypes = {
	children: PropTypes.func.isRequired,
};

export default AutoSize;
