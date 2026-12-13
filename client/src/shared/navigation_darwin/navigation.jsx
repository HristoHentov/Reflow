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

const Header = ({ history }) => {
	return (
		<div id='header-darwin' onMouseDown={dragWindow}>
			<CurveCut edge='bottom' radius={356} line='var(--line)' />
			<Controls />
			<Hero history={history} />
			<Progress history={history} />
		</div>
	);
};

Header.propTypes = {
	history: PropTypes.object.isRequired,
};

export default Header;
