//React modules
import PropTypes from 'prop-types';
import React from 'react';

const Button = ({ match, handler, icon, label }) => {
	return (
		<div className={`selector-button ${match ? 'active' : 'inactive'}`} onClick={handler}>
			<div className='selector-button-icon'>
				<i className='material-icons'>{icon}</i>
				<h2 className='selector-button-label'>{label}</h2>
			</div>
		</div>
	);
};

Button.propTypes = {
	icon: PropTypes.string.isRequired,
	label: PropTypes.string.isRequired,
	match: PropTypes.bool.isRequired,
	handler: PropTypes.func.isRequired,
};

export default Button;
