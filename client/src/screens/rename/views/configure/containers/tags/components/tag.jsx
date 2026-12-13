//React modules
import PropTypes from 'prop-types';
import React from 'react';

import { ruleInfo } from '../../../rules.js';

const Tag = ({ applyTag, count, id, name, options, type }) => {
	const info = ruleInfo(name);
	return (
		<button type='button' className='tag' title={`Add "${info.label}"`} onClick={() => applyTag(id, type, name, options)}>
			<i className='material-icons tag-icon'>{info.icon}</i>
			<span className='tag-text'>
				<span className='tag-name'>{info.label}</span>
				<span className='tag-hint'>{info.hint}</span>
			</span>
			{count > 0 && <span className='tag-counter'>{count}</span>}
			<i className='material-icons tag-add'>add</i>
		</button>
	);
};

Tag.propTypes = {
	applyTag: PropTypes.func.isRequired,
	count: PropTypes.number.isRequired,
	id: PropTypes.number.isRequired,
	name: PropTypes.string.isRequired,
	options: PropTypes.array.isRequired,
	type: PropTypes.string.isRequired,
};

export default Tag;
