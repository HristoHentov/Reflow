//React modules
import PropTypes from 'prop-types';
import React from 'react';

//Desktop shell
import { dragWindow } from '@/lib/bridge.js';

//Components
import Controls from './components/controls.jsx';
import Menu from './components/menu.jsx';

const Header = ({ history }) => {
	return (
		<div id='header-darwin' onMouseDown={dragWindow}>
			<Controls />
			<Menu history={history} />
		</div>
	);
};

Header.propTypes = {
	history: PropTypes.object.isRequired,
};

export default Header;
