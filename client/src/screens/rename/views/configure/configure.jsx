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
import Tags from './containers/tags';

//Actions
import * as alert_actions from '@/shared/notifications/alert/actions';
import * as progress_actions from '@/shared/progress/actions';

class Configure extends React.Component {
	handleSettings = () => {
		if (!this.props.store.progress.unsaved) {
			this.props.actions.alert.openAlert(
				'The file names haven\'t changed yet',
				'Click a rule to add it to the new file names, then continue.',
				[
					{
						label: 'OK',
						action: false,
					},
				],
				false
			);
			return;
		}
		let newNames = [];
		for (let i = 0; i < this.props.store.files.count; i++)
			newNames.push(`${this.props.store.files.data[i].newName}.${this.props.store.files.data[i].type}`);
		if (this.props.store.files.count != new Set(newNames).size) {
			this.props.actions.alert.openAlert(
				'Some files would get the same name',
				'Reflow will add a number to tell them apart, for example photo(1) and photo(2).',
				[
					{
						label: 'Continue',
						action: () => {
							this.props.actions.progress.progressToSettings('up');
							this.props.history.push('/app/rename/settings');
						},
					},
					{
						label: 'Go back',
						action: false,
					},
				],
				false
			);
			return;
		}
		this.props.actions.progress.progressToSettings('up');
		this.props.history.push('/app/rename/settings');
	};

	render() {
		return (
			<div className='rename-child configure'>
				<div className='viewer'>
					<Files />
					<Tags />
					<Attributes />
					<Options />
					<div className='next-to-settings'>
						<div className='next-button' onClick={this.handleSettings}>
							<i className='material-icons'>keyboard_arrow_down</i>
							<h2>Settings</h2>
							<i className='material-icons'>keyboard_arrow_down</i>
						</div>
					</div>
				</div>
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
	return { store: { progress: state.rename.progress, files: state.rename.files } };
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
