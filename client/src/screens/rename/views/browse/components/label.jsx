//React modules
import PropTypes from 'prop-types';
import React from 'react';

const Label = ({ match, icon, label }) => {
	return (
		<div className={`selector-label ${match ? 'active' : 'inactive'}`}>
			<div className='selector-label-icon'>
				<i className='material-icons'>{icon}</i>
				<h2 className='selector-label-label'>{label}</h2>
			</div>
		</div>
	);
};

Label.propTypes = {
	icon: PropTypes.string.isRequired,
	label: PropTypes.string.isRequired,
	match: PropTypes.bool.isRequired,
};

export default Label;
