//React modules
import PropTypes from 'prop-types';
import React from 'react';

// One step in the title bar: "1 Choose folder", "2 Build names" and so on.
// Steps already reached can be clicked to go back; the current one is highlighted.
const Step = ({ config, label, handleAction }) => {
	const reached = config.status === 'active';
	const clickable = reached && !config.current && !config.disable;
	return (
		<button
			type='button'
			className={`progress-step ${reached ? 'reached' : ''} ${config.current ? 'current' : ''}`}
			disabled={!clickable}
			onClick={handleAction}
		>
			<span className='num'>{config.iconLabel}</span>
			<span className='label'>{label}</span>
		</button>
	);
};

Step.propTypes = {
	config: PropTypes.object.isRequired,
	handleAction: PropTypes.func.isRequired,
	label: PropTypes.string.isRequired,
};

export default Step;
