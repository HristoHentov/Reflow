//React modules
import PropTypes from 'prop-types';
import React from 'react';

const Loader = ({ message }) => {
	return (
		<div id='configure-files-loader'>
			<div className='spinner-loader'>
				<div className='spinner-body' />
				<h2 className='loader-message'>{message}</h2>
			</div>
		</div>
	);
};

Loader.propTypes = {
	message: PropTypes.string.isRequired,
};

export default Loader;
