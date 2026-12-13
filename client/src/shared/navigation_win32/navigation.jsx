//React modules
import PropTypes from 'prop-types';
import CurveCut from '@/shared/curve-cut.jsx';
import React from 'react';

//Desktop shell
import { dragWindow } from '@/lib/bridge.js';

//Components
import Controls from './components/controls.jsx';
import Hero from '@/shared/hero/hero.jsx';
import Progress from '@/shared/progress';
import Title from './components/title.jsx';

const Header = ({ history }) => {
	return (
		<div id='header-win32' onMouseDown={dragWindow}>
			<CurveCut edge='bottom' radius={356} line='var(--line)' />
			<Title />
			<Hero history={history} />
			<Progress history={history} />
			<Controls />
		</div>
	);
};

Header.propTypes = {
	history: PropTypes.object.isRequired,
};

export default Header;
