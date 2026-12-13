//React modules
import PropTypes from 'prop-types';
import React from 'react';

const Messages = ({ count, handleBrowse, stage }) => {
	return (
		<div id='browse-messages'>
			<h1 className={`message ${stage === 'browse' ? 'active' : 'inactive'}`}>
				Choose a folder with the files you want to rename.
			</h1>
			<h1 className={`message ${stage === 'loading' ? 'active' : 'inactive'}`}>
				Reading the files in this folder...
			</h1>
			<h1 className={`message ${stage === 'configure' ? 'active' : 'inactive'}`}>
				Found <span>{count}</span> {count === 1 ? 'file' : 'files'}.
			</h1>
			<h3 className={`message ${stage === 'configure' ? 'active' : 'inactive'}`} onClick={handleBrowse}>
				Choose a different folder
			</h3>
		</div>
	);
};

Messages.propTypes = {
	count: PropTypes.number.isRequired,
	handleBrowse: PropTypes.func.isRequired,
	stage: PropTypes.string.isRequired,
};

export default Messages;
