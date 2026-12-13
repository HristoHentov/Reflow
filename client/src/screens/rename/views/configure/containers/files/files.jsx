//React modules
import PropTypes from 'prop-types';
import CurveCut from '@/shared/curve-cut.jsx';
import React from 'react';

//Redux modules
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';

//Virtual list: only the visible rows are drawn, so big folders stay fast
import { List } from 'react-virtualized';
import AutoSize from '@/shared/auto-size.jsx';

//Components
import File from './components/file.jsx';
import Loader from './components/loader.jsx';
import Sorts from './components/sorts.jsx';

//Actions
import * as files_actions from './actions';

//Helpers
import { syncFileOrder } from '../../preview.js';

const ROW_HEIGHT = 26;

// Last part of a folder path; the full path shows on hover.
const folderName = path => (path ? path.split(/[\\/]/).filter(Boolean).pop() || path : 'Files');

// Middle pane: every file with its current and new name. Fills whatever space the window gives it.
class Files extends React.Component {
	constructor() {
		super();
		this.state = { keyword: '' };
	}

	// Sort the list, then number the files in that order.
	sortFiles = (type, direction, field) => {
		this.props.actions.files.sort(type, direction, field);
		syncFileOrder();
	};

	searchFiles = evt => this.setState({ keyword: evt.target.value });

	renderRow = (files, { index, key, style }) => {
		const file = files[index];
		const previewId = this.props.store.files.previewId ?? this.props.store.files.data[0]?.id;
		return (
			<div key={key} style={style}>
				<File
					id={file.id}
					isSelected={file.isSelected}
					isPreviewed={file.id === previewId}
					showPreview={this.props.actions.files.setPreview}
					newName={file.newName}
					originalName={file.originalName}
					size={file.size}
					type={file.type}
					toggleIsSelected={this.props.actions.files.toggleIsSelected}
				/>
			</div>
		);
	};

	render() {
		const { data, loader, path, previewId } = this.props.store.files;
		const keyword = this.state.keyword.toLowerCase();
		const files = keyword ? data.filter(file => file.originalName.toLowerCase().includes(keyword)) : data;
		return (
			<section id='configure-files' className='pane'>
				<div className='files-toolbar'>
					<CurveCut edge='top' radius={372} />
					<div className='files-path' title={path}>
						<i className='material-icons'>folder</i>
						<span>{folderName(path)}</span>
					</div>
					<div className='hero-gap' />
					<div className='toolbar-right'>
						<div className='pane-search'>
							<i className='material-icons'>search</i>
							<input type='text' placeholder='Search files' onChange={this.searchFiles} />
						</div>
					</div>
				</div>
				<Sorts sortFiles={this.sortFiles} />
				<div className='files-body'>
					{loader.isLoading && <Loader message={loader.message} />}
					<AutoSize>
						{({ width, height }) => (
							<List
								className='files-list'
								width={width}
								height={height}
								rowCount={files.length}
								rowHeight={ROW_HEIGHT}
								rowRenderer={params => this.renderRow(files, params)}
								// Redraw the rows when the names change, not only when the count does
								data={data}
								previewId={previewId}
								noRowsRenderer={() => <div className='files-empty'>No files match your search.</div>}
							/>
						)}
					</AutoSize>
				</div>
			</section>
		);
	}
}

Files.propTypes = {
	actions: PropTypes.object.isRequired,
	store: PropTypes.object.isRequired,
};

const mapStateToProps = state => {
	return { store: { files: state.rename.files } };
};

const mapDispatchToProps = dispatch => {
	return {
		actions: {
			files: bindActionCreators(files_actions, dispatch),
		},
	};
};

export default connect(mapStateToProps, mapDispatchToProps)(Files);
