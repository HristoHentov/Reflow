//React modules
import PropTypes from 'prop-types';
import React from 'react';

const Step = ({ config, handleAction }) => {
	return (
		<div className='progress-step' style={config.style}>
			<div className={`circle ${config.status}`}>
				<div className={`icon ${config.status}`}>
					<h2 className={`label ${config.status}`}>{config.iconLabel}</h2>
				</div>
			</div>
			<div className='link'>
				<div
					className={`link-label ${config.current ? 'current' : ''} ${config.disable ? 'disable' : ''}`}
					onClick={handleAction}
				>
					{config.linkLabel}
				</div>
				<div className={`link-slider ${config.status}`} />
			</div>
		</div>
	);
};

Step.propTypes = {
	config: PropTypes.object.isRequired,
	handleAction: PropTypes.func.isRequired,
};

export default Step;
