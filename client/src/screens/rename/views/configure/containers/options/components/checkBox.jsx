import PropTypes from 'prop-types';
import React from 'react';

import { prettyName } from '../../../rules.js';

class CheckBox extends React.Component {
	constructor(props) {
		super();
		this.state = { isChecked: props.value };
	}

	handleClick = () => {
		this.props.updateAttributeOptions(this.props.optionIndex, !this.state.isChecked);
		this.setState({ isChecked: !this.state.isChecked });
	};

	render() {
		return (
			<div className='option checkbox'>
				<div className='checkbox-containter'>
					<div className='checkbox-label' onClick={this.handleClick}>
						<i className={`material-icons ${this.state.isChecked ? 'on' : 'off'}`}>done</i>
					</div>
					<input type='checkbox' defaultChecked={this.state.isChecked} />
				</div>
				<span className='input-name'>{prettyName(this.props.name)}</span>
			</div>
		);
	}
}

CheckBox.propTypes = {
	name: PropTypes.string.isRequired,
	optionIndex: PropTypes.number.isRequired,
	updateAttributeOptions: PropTypes.func.isRequired,
	value: PropTypes.bool.isRequired,
};

export default CheckBox;
