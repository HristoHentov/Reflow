//React modules
import PropTypes from 'prop-types';
import React from 'react';

//Redux modules
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';

//Components
import Attribute from './components/attribute';

//Helpers
import { syncRules } from '../../preview.js';
import { ruleInfo } from '../../rules.js';

//Actions
import * as attributes_actions from './actions';
import * as options_actions from '@/screens/rename/views/configure/containers/options/actions';
import * as progress_actions from '@/shared/progress/actions';
import * as tags_actions from '@/screens/rename/views/configure/containers/tags/actions';

// Right pane, top: the new name, built from the rules in order, drawn as a chain of
// connected blocks. Click a block to change its settings, drag it (or use the arrows)
// to reorder, and remove it with the x.
class Attributes extends React.Component {
	constructor(props) {
		super(props);
		this.state = { dragFrom: null, dragOver: null };
	}

	select = rule => {
		this.props.actions.options.updateOptions(rule.id, rule.name, rule.tagType, rule.options);
		this.props.actions.attributes.updateActiveId(rule.id);
	};

	move = (from, to) => {
		const rules = this.props.store.attributes.data;
		if (from === to || to < 0 || to >= rules.length) return;
		const updated = [...rules];
		updated.splice(to, 0, updated.splice(from, 1)[0]);
		this.props.actions.options.hideOptions();
		this.props.actions.attributes.update(updated);
		this.props.actions.attributes.updateIds();
		syncRules();
	};

	remove = index => {
		const rule = this.props.store.attributes.data[index];
		if (this.props.store.attributes.count === 1) this.props.actions.progress.clearUnsavedData();
		this.props.actions.options.hideOptions();
		this.props.actions.attributes.deleteAttribute(rule.id);
		this.props.actions.tags.subtractFromTagCount(rule.tagId);
		this.props.actions.attributes.updateIds();
		syncRules();
	};

	onDragStart = index => this.setState({ dragFrom: index });
	onDragOver = (index, evt) => {
		evt.preventDefault();
		if (this.state.dragOver !== index) this.setState({ dragOver: index });
	};
	onDrop = (index, evt) => {
		evt.preventDefault();
		const from = this.state.dragFrom;
		this.setState({ dragFrom: null, dragOver: null });
		if (from !== null) this.move(from, index);
	};
	onDragEnd = () => this.setState({ dragFrom: null, dragOver: null });

	render() {
		const { data, activeId } = this.props.store.attributes;
		const showingOptions = this.props.store.options.data.length > 0;
		const example = this.props.store.files.data[0];
		return (
			<section id='configure-attributes' className='pane'>
				<div className='section-title'>
					New name
					<span className='count'>{data.length ? `${data.length} ${data.length === 1 ? 'rule' : 'rules'}` : ''}</span>
				</div>
				<div className='recipe'>
					<div className='node terminal'>
						<i className='material-icons'>insert_drive_file</i>
						Each file
					</div>
					{data.length === 0 ? (
						<div className='recipe-empty'>
							<span className='wire' />
							<p>Add a rule from the list on the left. Rules join up in order to make the new name.</p>
						</div>
					) : (
						data.map((rule, index) => (
							<Attribute
								key={`${rule.id}-${rule.tagType}`}
								index={index}
								count={data.length}
								info={ruleInfo(rule.name)}
								options={rule.options}
								isActive={showingOptions && activeId === rule.id}
								isDragging={this.state.dragFrom === index}
								isDropTarget={this.state.dragOver === index && this.state.dragFrom !== index}
								onSelect={() => this.select(rule)}
								onMoveUp={() => this.move(index, index - 1)}
								onMoveDown={() => this.move(index, index + 1)}
								onRemove={() => this.remove(index)}
								onDragStart={() => this.onDragStart(index)}
								onDragOver={evt => this.onDragOver(index, evt)}
								onDrop={evt => this.onDrop(index, evt)}
								onDragEnd={this.onDragEnd}
							/>
						))
					)}
					<span className='wire' />
					<div className='node terminal result'>
						<i className='material-icons'>drive_file_rename_outline</i>
						<span className='result-text'>
							{example ? (
								<>
									<span className='dim'>e.g. </span>
									{`${example.newName || example.originalName}.${example.type}`}
								</>
							) : (
								'New name'
							)}
						</span>
					</div>
				</div>
			</section>
		);
	}
}

Attributes.propTypes = {
	actions: PropTypes.object.isRequired,
	store: PropTypes.object.isRequired,
};

const mapStateToProps = state => {
	return {
		store: { attributes: state.rename.attributes, options: state.rename.options, files: state.rename.files },
	};
};

const mapDispatchToProps = dispatch => {
	return {
		actions: {
			attributes: bindActionCreators(attributes_actions, dispatch),
			options: bindActionCreators(options_actions, dispatch),
			progress: bindActionCreators(progress_actions, dispatch),
			tags: bindActionCreators(tags_actions, dispatch),
		},
	};
};

export default connect(mapStateToProps, mapDispatchToProps)(Attributes);
