//React modules
import PropTypes from 'prop-types';
import React from 'react';

// A short summary of a rule's settings, shown under its name: "_trip", "from 1".
const summarize = options => {
	const parts = [];
	options.forEach(option => {
		const { name, value } = option.props;
		if ((option.type === 'TextBox' || option.type === 'TextArea') && value) parts.push(`"${value}"`);
		else if (option.type === 'NumericBox' && /start/i.test(name)) parts.push(`from ${value}`);
		else if (option.type === 'List' && value) parts.push(value);
	});
	return parts.join(' · ');
};

const Attribute = props => {
	const summary = summarize(props.options);
	const stop = handler => evt => {
		evt.stopPropagation();
		handler();
	};
	return (
		<>
			<span className={`wire ${props.isDropTarget ? 'drop' : ''}`} />
			<div
				className={`node rule ${props.isActive ? 'selected' : ''} ${props.isDragging ? 'dragging' : ''} ${
					props.isDropTarget ? 'drop-target' : ''
				}`}
				draggable
				onClick={props.onSelect}
				onDragStart={props.onDragStart}
				onDragOver={props.onDragOver}
				onDrop={props.onDrop}
				onDragEnd={props.onDragEnd}
				title='Click to change settings, drag to reorder'
			>
				<span className='node-index'>{props.index + 1}</span>
				<i className='material-icons node-icon'>{props.info.icon}</i>
				<span className='node-text'>
					<span className='node-name'>{props.info.label}</span>
					{summary && <span className='node-summary'>{summary}</span>}
				</span>
				<span className='node-actions'>
					<button type='button' title='Move up' disabled={props.index === 0} onClick={stop(props.onMoveUp)}>
						<i className='material-icons'>arrow_upward</i>
					</button>
					<button
						type='button'
						title='Move down'
						disabled={props.index === props.count - 1}
						onClick={stop(props.onMoveDown)}
					>
						<i className='material-icons'>arrow_downward</i>
					</button>
					<button type='button' title='Remove' className='remove' onClick={stop(props.onRemove)}>
						<i className='material-icons'>close</i>
					</button>
				</span>
			</div>
		</>
	);
};

Attribute.propTypes = {
	count: PropTypes.number.isRequired,
	index: PropTypes.number.isRequired,
	info: PropTypes.object.isRequired,
	isActive: PropTypes.bool.isRequired,
	isDragging: PropTypes.bool.isRequired,
	isDropTarget: PropTypes.bool.isRequired,
	onDragEnd: PropTypes.func.isRequired,
	onDragOver: PropTypes.func.isRequired,
	onDragStart: PropTypes.func.isRequired,
	onDrop: PropTypes.func.isRequired,
	onMoveDown: PropTypes.func.isRequired,
	onMoveUp: PropTypes.func.isRequired,
	onRemove: PropTypes.func.isRequired,
	onSelect: PropTypes.func.isRequired,
	options: PropTypes.array.isRequired,
};

export default Attribute;
