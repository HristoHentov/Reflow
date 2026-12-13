//React modules
import PropTypes from 'prop-types';
import React from 'react';

//Redux modules
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';

//Components
import CheckBox from './components/checkBox';
import CheckList from './components/checkList';
import List from './components/list';
import NumericBox from './components/numericBox';
import TextArea from './components/textArea';
import TextBox from './components/textBox';
import Toggle from './components/toggle';

//Helpers
import { optionsToObject, withPreview } from '../../preview.js';
import { ruleInfo } from '../../rules.js';

//Actions
import * as attributes_actions from '@/screens/rename/views/configure/containers/attributes/actions';

class Options extends React.Component {
	constructor() {
		super();
		this.options = {
			CheckBox,
			CheckList,
			List,
			NumericBox,
			TextArea,
			TextBox,
			Toggle,
		};
	}

	renderOptions = (data, attributeId) => {
		return data.map((option, index) => {
			const OptionComponent = this.options[option.type];
			return (
				<div className='option-wrapper' key={`${attributeId}-options-wrapper-${index}`}>
					{option.type === 'CheckList' ? (
						<CheckList
							{...option.props}
							updateAttributeOptions={this.updateAttributeOptions}
							optionIndex={index}
							attributeOptions={this.props.store.attributes.data[this.props.store.options.attributeId].options}
						/>
					) : (
						<OptionComponent
							{...option.props}
							updateAttributeOptions={this.updateAttributeOptions}
							optionIndex={index}
						/>
					)}
				</div>
			);
		});
	};

	updateAttributeOptions = (optionIndex, value) => {
		const updatedOptions = this.props.store.attributes.data[this.props.store.options.attributeId].options.map(
			(option, index) => {
				if (index === optionIndex) return { ...option, props: { ...option.props, value } };
				return { ...option };
			}
		);
		this.props.actions.attributes.updateOptions(this.props.store.options.attributeId, updatedOptions);
		this.updateOptionsData(updatedOptions);
	};

	updateOptionsData = updatedOptions =>
		withPreview(api =>
			api.updateTagsData({
				OrderId: this.props.store.options.attributeId,
				TagType: this.props.store.options.tagType,
				Options: optionsToObject(updatedOptions),
			})
		);

	render() {
		const { data, attributeId, name } = this.props.store.options;
		return (
			<section id='configure-options' className='pane'>
				<div className='section-title'>
					{data.length ? `${ruleInfo(name).label} settings` : 'Settings'}
				</div>
				<div className='options-list'>
					{data.length === 0 ? (
						<p className='pane-hint'>Click a rule in the new name to change its settings.</p>
					) : (
						this.renderOptions(data, attributeId)
					)}
				</div>
			</section>
		);
	}
}

Options.propTypes = {
	actions: PropTypes.object.isRequired,
	store: PropTypes.object.isRequired,
};

const mapStateToProps = state => {
	return { store: { options: state.rename.options, attributes: state.rename.attributes } };
};

const mapDispatchToProps = dispatch => {
	return {
		actions: {
			attributes: bindActionCreators(attributes_actions, dispatch),
		},
	};
};

export default connect(mapStateToProps, mapDispatchToProps)(Options);
