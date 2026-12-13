//React modules
import PropTypes from 'prop-types';
import React from 'react';

class Tag extends React.Component {
	render() {
		return (
			<div
				className='tag'
				onClick={this.props.applyTag.bind(this, this.props.id, this.props.type, this.props.name, this.props.options)}
			>
				<i className='material-icons'>style</i>
				<h2 className='tag-name'>{this.props.name}</h2>
				<div className={`tag-counter ${this.props.count > 1 ? 'show' : 'hide'}`}>{this.props.count}</div>
			</div>
		);
	}
}

Tag.propTypes = {
	applyTag: PropTypes.func.isRequired,
	count: PropTypes.number.isRequired,
	id: PropTypes.number.isRequired,
	name: PropTypes.string.isRequired,
	options: PropTypes.array.isRequired,
	type: PropTypes.string.isRequired,
};

export default Tag;
