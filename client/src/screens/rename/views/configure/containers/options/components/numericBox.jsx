import PropTypes from 'prop-types';
import React from 'react';

import { prettyName } from '../../../rules.js';

class NumericBox extends React.Component {
	constructor(props) {
		super();
		this.state = { number: props.value };
	}

	handleOnChange = evt => {
		let userEneteredNumber = parseInt(evt.target.value);
		if (userEneteredNumber >= 0 && userEneteredNumber <= 10000) {
			this.props.updateAttributeOptions(this.props.optionIndex, userEneteredNumber);
			this.setState({ number: userEneteredNumber });
		}
	};

	handleAdd = () => {
		if (this.state.number < 10000) {
			this.props.updateAttributeOptions(this.props.optionIndex, this.state.number + 1);
			this.setState({ number: this.state.number + 1 });
		}
	};

	handleSubtract = () => {
		if (this.state.number > 0) {
			this.props.updateAttributeOptions(this.props.optionIndex, this.state.number - 1);
			this.setState({ number: this.state.number - 1 });
		}
	};

	render() {
		return (
			<div className='option numericbox'>
				<div className='input-name'>{prettyName(this.props.name)}</div>
				<div className='numericbox-container'>
					<button className='subtract' onClick={this.handleSubtract}>
						<i className='material-icons'>remove</i>
					</button>
					<input className='input-number' type='number' value={this.state.number} onChange={this.handleOnChange} />
					<button className='add' onClick={this.handleAdd}>
						<i className='material-icons'>add</i>
					</button>
				</div>
			</div>
		);
	}
}

NumericBox.propTypes = {
	name: PropTypes.string.isRequired,
	optionIndex: PropTypes.number.isRequired,
	updateAttributeOptions: PropTypes.func.isRequired,
	value: PropTypes.number.isRequired,
};

export default NumericBox;
