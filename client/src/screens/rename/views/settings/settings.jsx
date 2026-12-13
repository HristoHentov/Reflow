//React modules
import PropTypes from 'prop-types';
import React from 'react';

//Redux modules
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';

//Desktop shell
import { chooseFolder } from '@/lib/bridge.js';

//Components
import Panel from './components/panel.jsx';
import Setting from './components/setting.jsx';

//Actions
import * as files_actions from '@/screens/rename/views/configure/containers/files/actions';
import * as progress_actions from '@/shared/progress/actions';
import * as settings_actions from './actions';

class Settings extends React.Component {
	constructor() {
		super();
		this.state = { panel: 'location' };
		this.options = {
			backup: [
				{
					action: () => {
						chooseFolder().then(path => {
							if (path) {
								this.props.actions.settings.setBackupOption('yes', 0);
								this.props.actions.settings.setBackupOptionPath(path);
								this.setState({ panel: 'finalize' });
							}
						});
					},
					label: 'Yes',
					icon: 'create_new_folder',
					value: 'yes',
				},
				{
					action: () => {
						this.props.actions.settings.setBackupOption('no', 1);
						this.props.actions.settings.setBackupOptionPath('');
						this.setState({ panel: 'finalize' });
					},
					label: 'No',
					icon: 'close',
					value: 'no',
				},
			],
			exists: [
				{
					action: () => {
						this.props.actions.settings.setExistsOption('replace', 0);
						this.setState({ panel: 'finalize' });
					},
					label: 'Replace',
					icon: 'cached',
					value: 'replace',
				},
				{
					action: () => {
						this.props.actions.settings.setExistsOption('skip', 1);
						this.setState({ panel: 'finalize' });
					},
					label: 'Skip',
					icon: 'fast_forward',
					value: 'skip',
				},
				{
					action: () => {
						this.props.actions.settings.setExistsOption('keepBoth', 2);
						this.setState({ panel: 'finalize' });
					},
					label: 'Keep both',
					icon: 'group',
					value: 'keepBoth',
				},
				{
					action: () => {
						chooseFolder().then(path => {
							if (path) {
								this.props.actions.settings.setExistsOption('moveToFolder', 3);
								this.props.actions.settings.setExistsOptionPath(path);
								this.setState({ panel: 'finalize' });
							}
						});
					},
					label: 'Move old file',
					icon: 'folder_open',
					value: 'moveToFolder',
				},
			],
			location: [
				{
					action: () => {
						this.props.actions.settings.setExistsOption('none', 1);
						this.props.actions.settings.setLocationOption('inplace', 0);
						this.props.actions.settings.setLocationOptionPath('');
						this.setState({ panel: 'backup' });
					},
					label: 'Same folder',
					icon: 'folder_open',
					value: 'inplace',
				},
				{
					action: () => {
						chooseFolder().then(path => {
							if (path) {
								this.props.actions.settings.setLocationOption('custom', 1);
								this.props.actions.settings.setBackupOption('no', 1);
								this.props.actions.settings.setLocationOptionPath(path);
								this.props.actions.files.setPath(path);
								this.setState({ panel: 'exists' });
							}
						});
					},
					label: 'New folder',
					icon: 'create_new_folder',
					value: 'custom',
				},
			],
		};
	}

	handleFinalize = () => {
		this.props.actions.progress.progressToFinalize('up');
		this.props.history.push('/app/rename/finalize');
	};

	render() {
		return (
			<div className='rename-child settings'>
				<div className='setting-container'>
					<Panel active={this.state.panel === 'location' ? true : false}>
						<Setting
							number={1}
							options={this.options.location}
							prompt={'Where should the renamed files go?'}
							value={this.props.store.settings.backup}
						/>
					</Panel>
					<Panel active={this.state.panel === 'backup' ? true : false}>
						<Setting
							number={2}
							options={this.options.backup}
							prompt={'Keep a copy of the original files, just in case?'}
							value={this.props.store.settings.backup}
						/>
					</Panel>
					<Panel active={this.state.panel === 'exists' ? true : false}>
						<Setting
							number={2}
							options={this.options.exists}
							prompt={'What if a file with the new name is already there?'}
							value={this.props.store.settings.exists}
						/>
					</Panel>
					<Panel active={this.state.panel === 'finalize' ? true : false}>
						<div className='finalize setting'>
							<div className='number-label'>3</div>
							<h1 className='prompt'>Check your choices, then click Rename files.</h1>
							<div className='verify-container'>
								<div
									className='verify'
									onClick={() => {
										this.setState({ panel: 'backup' });
									}}
								>
									<span className='option-type'>Keep a copy: </span>
									<span className='value'>{this.options.backup[this.props.store.settings.backupActive].label}</span>
									<span className='edit-option'>Change</span>
								</div>
								<div
									className='verify'
									onClick={() => {
										this.setState({ panel: 'exists' });
									}}
								>
									<span className='option-type'>If the name is taken: </span>
									<span className='value'>{this.options.exists[this.props.store.settings.existsActive].label}</span>
									<span className='edit-option'>Change</span>
								</div>
							</div>
							<div className='next-to-finalize'>
								<div className='next-button' onClick={this.handleFinalize}>
									<i className='material-icons'>keyboard_arrow_down</i>
									<h2>Rename files</h2>
									<i className='material-icons'>keyboard_arrow_down</i>
								</div>
							</div>
						</div>
					</Panel>
				</div>
			</div>
		);
	}
}

Settings.propTypes = {
	actions: PropTypes.object.isRequired,
	history: PropTypes.object.isRequired,
	store: PropTypes.object.isRequired,
};

const mapStateToProps = state => {
	return { store: { settings: state.rename.settings, files: state.rename.files } };
};

const mapDispatchToProps = dispatch => {
	return {
		actions: {
			files: bindActionCreators(files_actions, dispatch),
			progress: bindActionCreators(progress_actions, dispatch),
			settings: bindActionCreators(settings_actions, dispatch),
		},
	};
};

export default connect(mapStateToProps, mapDispatchToProps)(Settings);
