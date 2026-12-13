//React modules
import PropTypes from 'prop-types';
import React from 'react';

const Progress = ({ message, progress }) => {
	return (
		<div className='renaming-progess'>
			<div className='full-bar-progress'>
				<div className='load-bar' style={{ width: `${progress}%` }} />
			</div>
			<div className='label-container' style={{ width: `${progress}%` }}>
				<div className='progress-label'>
					<div className='label-arrow' />
					<h2>{`${progress}%`}</h2>
				</div>
			</div>
			<div className='progress-stage'>
				<h1>{message}</h1>
			</div>
		</div>
	);
};

Progress.propTypes = {
	message: PropTypes.string.isRequired,
	progress: PropTypes.number.isRequired,
};

export default Progress;
