//React modules
import PropTypes from 'prop-types';
import React from 'react';

//Redux modules
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';

//Containers
import Attributes from './containers/attributes';
import Files from './containers/files';
import Options from './containers/options';
import Preview from './containers/preview/preview.jsx';
import Tags from './containers/tags';

//Actions
import * as alert_actions from '@/shared/notifications/alert/actions';
import * as progress_actions from '@/shared/progress/actions';

// Three columns, like a desktop editor: rules to add and a preview of the picked file on the
// left, the files and their new names in the middle, and the name recipe with the selected
// rule's settings on the right.
class Configure extends React.Component {
	goToSettings = () => {
		this.props.actions.progress.progressToSettings('up');
		this.props.history.push('/app/rename/settings');
	};

	handleSettings = () => {
		if (!this.props.store.progress.unsaved) {
			this.props.actions.alert.openAlert(
				'The file names haven\'t changed yet',
				'Add a rule from the list on the left, then continue.',
				[{ label: 'OK', action: false }],
				false
			);
			return;
		}
		const { data, count } = this.props.store.files;
		const newNames = data.map(file => `${file.newName}.${file.type}`);
		if (count != new Set(newNames).size) {
			this.props.actions.alert.openAlert(
				'Some files would get the same name',
				'Reflow will add a number to tell them apart, for example photo(1) and photo(2).',
				[
					{ label: 'Continue', action: this.goToSettings },
					{ label: 'Go back', action: false },
				],
				false
			);
			return;
		}
		this.goToSettings();
	};

	render() {
		const { data, count } = this.props.store.files;
		const changed = data.filter(file => file.newName && file.newName !== file.originalName).length;
		const rules = this.props.store.attributes.count;
		return (
			<div className='rename-child configure'>
				<div className='configure-grid'>
					<aside className='configure-side left'>
						<Tags />
						<Preview />
					</aside>
					<Files />
					<aside className='configure-side right'>
						<Attributes />
						<Options />
					</aside>
				</div>
				<footer className='configure-footer'>
					<span className='stat'>
						<b>{count}</b> files
					</span>
					<span className='stat'>
						<b>{changed}</b> will be renamed
					</span>
					<span className='stat'>
						<b>{rules}</b> {rules === 1 ? 'rule' : 'rules'}
					</span>
					<span className='spacer' />
					<button type='button' className='btn primary' onClick={this.handleSettings}>
						Next: options
						<i className='material-icons'>arrow_forward</i>
					</button>
				</footer>
			</div>
		);
	}
}

Configure.propTypes = {
	actions: PropTypes.object.isRequired,
	history: PropTypes.object.isRequired,
	store: PropTypes.object.isRequired,
};

const mapStateToProps = state => {
	return {
		store: { progress: state.rename.progress, files: state.rename.files, attributes: state.rename.attributes },
	};
};

const mapDispatchToProps = dispatch => {
	return {
		actions: {
			alert: bindActionCreators(alert_actions, dispatch),
			progress: bindActionCreators(progress_actions, dispatch),
		},
	};
};

export default connect(mapStateToProps, mapDispatchToProps)(Configure);
