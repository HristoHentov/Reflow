//React modules
import PropTypes from 'prop-types';
import React from 'react';
import { Route, Routes } from 'react-router';
import { TransitionGroup, CSSTransition } from 'react-transition-group';

//Redux modules
import { connect } from 'react-redux';

//Shared
import { isMac } from '@/lib/bridge.js';
import { createRefCache, withRouter } from '@/lib/router.jsx';
import Alert from '@/shared/notifications/alert';
import Nav_Darwin from '@/shared/navigation_darwin';
import Nav_Win32 from '@/shared/navigation_win32';

//Screens
import File from '@/screens/file/file.jsx';
import History from '@/screens/history/history.jsx';
import Rename from '@/screens/rename';
import Settings from '@/screens/settings/settings.jsx';

//Global styles
import '@/styles/main.sass';

const Navigation = isMac ? Nav_Darwin : Nav_Win32;
const pageRef = createRefCache();

const App = ({ history, location, filesLoading }) => {
	const pageKey = location.pathname.substr(0, location.pathname.lastIndexOf('/')) || 'root';
	const nodeRef = pageRef(pageKey);
	return (
		<div id='root'>
			<Alert />
			<Navigation history={history} />
			<div className={`viewer ${filesLoading ? 'disabled' : ''}`}>
				<TransitionGroup style={{ width: '100%', height: '100%', position: 'relative' }}>
					<CSSTransition
						key={pageKey}
						nodeRef={nodeRef}
						timeout={300}
						classNames='fade'
					>
						<div ref={nodeRef} className='transition-page'>
							<Routes location={location}>
								<Route path='rename/*' element={<Rename history={history} location={location} />} />
								<Route path='file' element={<File />} />
								<Route path='history' element={<History />} />
								<Route path='settings' element={<Settings />} />
							</Routes>
						</div>
					</CSSTransition>
				</TransitionGroup>
			</div>
		</div>
	);
};

App.propTypes = {
	filesLoading: PropTypes.bool.isRequired,
	history: PropTypes.object.isRequired,
	location: PropTypes.object.isRequired,
};

const mapStateToProps = state => {
	return {
		filesLoading: state.rename.files.loader.isLoading,
	};
};

export default withRouter(connect(mapStateToProps, null)(App));
