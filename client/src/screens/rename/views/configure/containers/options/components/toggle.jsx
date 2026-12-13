import PropTypes from 'prop-types';
import React from 'react';

import { prettyName } from '../../../rules.js';

class Toggle extends React.Component {
	constructor(props) {
		super();
		this.state = { isToggleOn: props.value };
	}

	handleClick = () => {
		this.props.updateAttributeOptions(this.props.optionIndex, !this.state.isToggleOn);
		this.setState({ isToggleOn: !this.state.isToggleOn });
	};

	render() {
		return (
			<div className='option toggle'>
				<div className='input-name'>{prettyName(this.props.name)}</div>
				<div className='input-toggle' onClick={this.handleClick}>
					<span className={`input-toggle-on ${this.state.isToggleOn ? 'on' : 'off'}`}>YES</span>
					<span className={`input-toggle-off ${this.state.isToggleOn ? 'on' : 'off'}`}>NO</span>
					<div className={`input-toggle-button ${this.state.isToggleOn ? 'on' : 'off'}`} />
				</div>
				<input type='checkbox' defaultChecked={this.state.isToggleOn} />
			</div>
		);
	}
}

Toggle.propTypes = {
	name: PropTypes.string.isRequired,
	optionIndex: PropTypes.number.isRequired,
	updateAttributeOptions: PropTypes.func.isRequired,
	value: PropTypes.bool.isRequired,
};

export default Toggle;
