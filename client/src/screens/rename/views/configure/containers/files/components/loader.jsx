//React modules
import PropTypes from 'prop-types';
import React from 'react';

const Loader = ({ message }) => {
	return (
		<div className='files-loader'>
			<span className='spinner' />
			{message}
		</div>
	);
};

Loader.propTypes = {
	message: PropTypes.string.isRequired,
};

export default Loader;
