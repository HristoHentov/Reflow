//React modules
import PropTypes from 'prop-types';
import React from 'react';

const File = ({ isSelected, isPreviewed, newName, originalName, size, type, toggleIsSelected, showPreview, id }) => {
	// With no rules yet the backend has no new name; show the current one, greyed out.
	const shownName = newName || originalName;
	const changed = shownName !== originalName;
	return (
		<div
			className={`file-row ${isSelected ? '' : 'excluded'} ${isPreviewed ? 'previewed' : ''}`}
			onClick={() => showPreview(id)}
		>
			<div
				className='cell select'
				title={isSelected ? 'Leave this file out' : 'Include this file'}
				onClick={evt => {
					evt.stopPropagation();
					toggleIsSelected(id);
				}}
			>
				<span className={`check ${isSelected ? 'on' : ''}`}>
					<i className='material-icons'>check</i>
				</span>
			</div>
			<div className='cell type'>
				<span className='pill'>{type}</span>
			</div>
			<div className='cell original' title={`${originalName}.${type}`}>
				{originalName}
			</div>
			<div className={`cell new ${changed ? 'changed' : ''}`} title={`${shownName}.${type}`}>
				<i className='material-icons arrow'>arrow_forward</i>
				<span>{shownName}</span>
			</div>
			<div className='cell size'>{size}</div>
		</div>
	);
};

File.propTypes = {
	id: PropTypes.number.isRequired,
	isPreviewed: PropTypes.bool.isRequired,
	isSelected: PropTypes.bool.isRequired,
	newName: PropTypes.string.isRequired,
	originalName: PropTypes.string.isRequired,
	size: PropTypes.string.isRequired,
	type: PropTypes.string.isRequired,
	showPreview: PropTypes.func.isRequired,
	toggleIsSelected: PropTypes.func.isRequired,
};

export default File;
