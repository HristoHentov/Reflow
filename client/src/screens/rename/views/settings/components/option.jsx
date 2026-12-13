import PropTypes from 'prop-types';
import React from 'react';

const Option = ({ action, label, icon, selected }) => {
	return (
		<div className={`option ${selected ? 'active' : ''}`} onClick={action}>
			<i className='material-icons'>{icon}</i>
			<h2 className='label'>{label}</h2>
		</div>
	);
};

Option.propTypes = {
	action: PropTypes.func.isRequired,
	label: PropTypes.string.isRequired,
	icon: PropTypes.string.isRequired,
	selected: PropTypes.bool.isRequired,
};

export default Option;
