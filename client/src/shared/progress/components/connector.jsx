//React modules
import PropTypes from 'prop-types';
import React from 'react';

const Connector = ({ config }) => {
	return (
		<div className='progress-connector' style={config.style}>
			<div className={`bar ${config.status}`} />
		</div>
	);
};

Connector.propTypes = {
	config: PropTypes.object.isRequired,
};

export default Connector;
