//React modules
import PropTypes from 'prop-types';
import React from 'react';

//Redux modules
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';

//Desktop shell
import { allowPreview, chooseFolder } from '@/lib/bridge.js';


//Actions
import * as alert_actions from '@/shared/notifications/alert/actions';
import * as files_actions from '@/screens/rename/views/configure/containers/files/actions';
import * as progress_actions from '@/shared/progress/actions';
import * as tags_actions from '@/screens/rename/views/configure/containers/tags/actions';

//Reflow API
import APIController from '@/lib/reflow';

class Browse extends React.Component {
	constructor() {
		super();
		this.state = { stage: 'browse' };
		this.reflow = new APIController();
	}

	handleBrowse = async () => {
		const folder = await chooseFolder();
		if (!folder) return;
		this.setState({ stage: 'loading' });
		try {
			const [files, tags] = await Promise.all([this.reflow.fetchFilesInDirectory(folder), this.reflow.fetchTags()]);
			const count = await this.reflow.fetchFilesCount();
			this.props.actions.files.load(files);
			this.props.actions.files.setPath(folder);
			this.props.actions.files.setSource(folder);
			// Previews are a nice extra: if the folder can't be opened for them, carry on without.
			allowPreview(folder).catch(err => console.warn('No previews for this folder', err));
			this.props.actions.tags.load(tags);
			this.props.actions.files.setCount(count);
			this.setState({ stage: 'configure' });
		} catch (err) {
			console.error(err);
			this.props.actions.alert.openAlert(
				'Reflow couldn\'t open that folder',
				'Check that the folder still exists and that you have permission to open it, then try again.',
				[
					{
						label: 'OK',
						action: () => {
							this.setState({ stage: 'browse' });
						},
					},
				],
				err
			);
		}
	};

	handleConfigure = () => {
		this.props.history.push('/app/rename/configure');
		this.props.actions.progress.progressToConfigure('up');
	};

	render() {
		const { stage } = this.state;
		const { count, path } = this.props.store.files;
		return (
			<div className='rename-child browse'>
				<main className='browse-card'>
					<div className={`browse-icon ${stage}`}>
						{stage === 'loading' ? <span className='spinner' /> : <i className='material-icons'>{stage === 'configure' ? 'folder_open' : 'folder'}</i>}
					</div>
					{stage === 'configure' ? (
						<>
							<h1>
								Found <b>{count}</b> {count === 1 ? 'file' : 'files'}
							</h1>
							<p className='browse-path' title={path}>
								{path}
							</p>
							<div className='browse-actions'>
								<button type='button' className='btn primary' onClick={this.handleConfigure}>
									Next: build names
									<i className='material-icons'>arrow_forward</i>
								</button>
								<button type='button' className='btn ghost' onClick={this.handleBrowse}>
									Choose a different folder
								</button>
							</div>
						</>
					) : (
						<>
							<h1>{stage === 'loading' ? 'Reading the folder…' : 'Rename lots of files at once'}</h1>
							<p>Pick a folder. You will see every new name before anything changes.</p>
							<div className='browse-actions'>
								<button
									type='button'
									className='btn primary'
									disabled={stage === 'loading'}
									onClick={this.handleBrowse}
								>
									<i className='material-icons'>folder_open</i>
									Choose folder
								</button>
							</div>
						</>
					)}
				</main>
			</div>
		);
	}
}

Browse.propTypes = {
	actions: PropTypes.object.isRequired,
	history: PropTypes.object.isRequired,
	store: PropTypes.object.isRequired,
};

const mapStateToProps = state => {
	return {
		store: { files: state.rename.files },
	};
};

const mapDispatchToProps = dispatch => {
	return {
		actions: {
			alert: bindActionCreators(alert_actions, dispatch),
			files: bindActionCreators(files_actions, dispatch),
			progress: bindActionCreators(progress_actions, dispatch),
			tags: bindActionCreators(tags_actions, dispatch),
		},
	};
};

export default connect(mapStateToProps, mapDispatchToProps)(Browse);
