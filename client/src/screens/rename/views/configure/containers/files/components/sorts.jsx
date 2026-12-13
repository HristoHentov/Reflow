//React modules
import PropTypes from 'prop-types';
import React from 'react';

const COLUMNS = [
	{ key: 'select', label: '', field: 'isSelected', type: 'boolean' },
	{ key: 'type', label: 'Type', field: 'type', type: 'string' },
	{ key: 'original', label: 'Current name', field: 'originalName', type: 'string' },
	{ key: 'new', label: 'New name', field: 'newName', type: 'string' },
	{ key: 'size', label: 'Size', field: 'size', type: 'string' },
];

// Column headers of the file list. Click one to sort by it, click again to reverse.
const Sorts = ({ sortFiles }) => {
	const [sort, setSort] = React.useState({ key: null, down: true });

	const onSort = column => {
		const down = sort.key === column.key ? !sort.down : true;
		sortFiles(column.type, down ? 'down' : 'up', column.field);
		setSort({ key: column.key, down });
	};

	return (
		<div className='file-row header'>
			{COLUMNS.map(column => (
				<div
					key={column.key}
					className={`cell ${column.key} ${sort.key === column.key ? 'sorted' : ''}`}
					onClick={() => onSort(column)}
				>
					{column.key === 'new' && <span className='cell arrow' />}
					{column.label}
					{sort.key === column.key && column.label && (
						<i className='material-icons'>{sort.down ? 'arrow_drop_down' : 'arrow_drop_up'}</i>
					)}
				</div>
			))}
		</div>
	);
};

Sorts.propTypes = {
	sortFiles: PropTypes.func.isRequired,
};

export default Sorts;
