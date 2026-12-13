//React modules
import MediaQuery from 'react-responsive';
import PropTypes from 'prop-types';
import React from 'react';

const Selector = ({ handleOpenInFolder, open }) => {
	return (
		<div className='open-in-folder'>
			<svg className='svg-open-in-folder' viewport='0 0 100 100'>
				<circle
					className={`circle-open-in-folder small ${open ? 'open' : ''}`}
					r='155'
					cx='185'
					cy='185'
					fill='transparent'
					strokeDasharray='973.89'
				/>
				<MediaQuery query='(min-width: 1600px) and (min-height: 900px)'>
					<circle
						className={`circle-open-in-folder ${open ? 'open' : ''}`}
						r='180'
						cx='215'
						cy='215'
						fill='transparent'
						strokeDasharray='1130.97'
					/>
				</MediaQuery>
			</svg>

			<div className={`folder-button ${open ? 'open' : ''}`} onClick={handleOpenInFolder}>
				<div className='folder-button-icon'>
					<i className='material-icons'>folder_open</i>
					<h2 className='folder-button-label'>Show files</h2>
				</div>
			</div>
		</div>
	);
};

Selector.propTypes = {
	handleOpenInFolder: PropTypes.func.isRequired,
	open: PropTypes.bool.isRequired,
};

export default Selector;
