//React modules
import PropTypes from 'prop-types';
import React from 'react';

//Redux modules
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';

//Components
import Tag from './components/tag.jsx';

//Helpers
import { optionsToObject, withPreview } from '../../preview.js';

//Actions
import * as attributes_actions from '@/screens/rename/views/configure/containers/attributes/actions';
import * as options_actions from '@/screens/rename/views/configure/containers/options/actions';
import * as progress_actions from '@/shared/progress/actions';
import * as tags_actions from './actions';

// Left pane: the rules you can add to the new names.
class Tags extends React.Component {
	constructor(props) {
		super(props);
		this.state = { keyword: '' };
	}

	searchTags = evt => this.setState({ keyword: evt.target.value });

	applyTagToFiles = async (tagId, tagType, name, options) => {
		// The new rule's position; read it now, before the store changes.
		const attributeId = this.props.store.attributes.count;
		const ok = await withPreview(api =>
			api.applyTagToFiles({ OrderId: attributeId, TagType: tagType, Options: optionsToObject(options) })
		);
		if (!ok) return;
		this.props.actions.attributes.applyAttribute(tagId, tagType, name, options);
		this.props.actions.progress.setUnsavedData();
		this.props.actions.tags.addToTagCount(tagId);
		this.props.actions.options.updateOptions(attributeId, name, tagType, options);
	};

	render() {
		const keyword = this.state.keyword.toLowerCase();
		const tags = this.props.store.tags.data.filter(tag => tag.name.toLowerCase().includes(keyword));
		return (
			<section id='configure-tags' className='pane'>
				<div className='section-title'>Add a rule</div>
				<div className='pane-search'>
					<i className='material-icons'>search</i>
					<input type='text' placeholder='Filter rules' onChange={this.searchTags} />
				</div>
				<div className='tag-list'>
					{tags.map(tag => (
						<Tag
							key={tag.id}
							applyTag={this.applyTagToFiles}
							id={tag.id}
							count={tag.count}
							name={tag.name}
							options={tag.options}
							type={tag.tagType}
						/>
					))}
				</div>
				<p className='pane-hint'>Click a rule to add it to the end of the new name.</p>
			</section>
		);
	}
}

Tags.propTypes = {
	actions: PropTypes.object.isRequired,
	store: PropTypes.object.isRequired,
};

const mapStateToProps = state => {
	return { store: { tags: state.rename.tags, attributes: state.rename.attributes } };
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

export default connect(mapStateToProps, mapDispatchToProps)(Tags);
