//React modules
import PropTypes from 'prop-types';
import React from 'react';

const File = ({ isSelected, newName, originalName, size, type, toggleIsSelected, id }) => {
	return (
		<div className='file' onClick={toggleIsSelected.bind(this, id)}>
			<div className='file-select'>
				<div className={`file-check ${isSelected ? 'checked' : 'unchecked'}`}>
					<i className='material-icons'>done</i>
				</div>
			</div>
			<div className='file-type'>
				<span>{type}</span>
			</div>
			<div className='file-original'>{originalName}</div>
			<div className='file-new'>{newName}</div>
			<div className='file-size'>{size}</div>
		</div>
	);
};

File.propTypes = {
	id: PropTypes.number.isRequired,
	isSelected: PropTypes.bool.isRequired,
	newName: PropTypes.string.isRequired,
	originalName: PropTypes.string.isRequired,
	size: PropTypes.string.isRequired,
	type: PropTypes.string.isRequired,
	toggleIsSelected: PropTypes.func.isRequired,
};

export default File;
