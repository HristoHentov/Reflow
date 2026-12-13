//React modules
import PropTypes from 'prop-types';
import React from 'react';

const Spinner = ({ isSpinning }) => {
	return (
		<svg className={`spinner ${isSpinning ? 'active' : ''}`} viewport='0 0 100 100'>
			<circle className='background small' r='155' cx='185' cy='185' fill='transparent' strokeDasharray='973.89' />
			<circle
				className={`loader small ${isSpinning ? 'active' : ''}`}
				r='155'
				cx='185'
				cy='185'
				fill='transparent'
				strokeDasharray='973.89'
			/>
		</svg>
	);
};

Spinner.propTypes = {
	isSpinning: PropTypes.bool.isRequired,
};

export default Spinner;
