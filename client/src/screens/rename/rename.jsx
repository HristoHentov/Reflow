//React modules
import PropTypes from 'prop-types';
import React from 'react';
import { Route, Routes } from 'react-router';
import { TransitionGroup, CSSTransition } from 'react-transition-group';

//Redux modules
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';

//Shared
import { createRefCache } from '@/lib/router.jsx';
import Progress from '@/shared/progress';

//Views
import Browse from '@/screens/rename/views/browse';
import Configure from '@/screens/rename/views/configure';
import Finalize from '@/screens/rename/views/finalize';
import Settings from '@/screens/rename/views/settings';

//Actions
import * as progressActions from '@/shared/progress/actions';

class Rename extends React.Component {
	constructor(props) {
		super(props);
		this.pageRef = createRefCache();
	}

	componentDidMount() {
		setTimeout(() => this.props.actions.progress.initialize(), 0);
	}

	componentWillUnmount() {
		this.props.actions.progress.setDefault();
	}

	childFactoryCreator = animation => child => React.cloneElement(child, { classNames: animation });

	render() {
		const { history, location } = this.props;
		const nodeRef = this.pageRef(location.pathname);
		return (
			<div id='rename'>
				<TransitionGroup childFactory={this.childFactoryCreator(this.props.store.progress.animation)}>
					<CSSTransition
						key={location.pathname}
						nodeRef={nodeRef}
						timeout={500}
						classNames={this.props.store.progress.animation}
					>
						<div ref={nodeRef} className='transition-page'>
							<Routes location={location}>
								<Route path='browse' element={<Browse history={history} />} />
								<Route path='configure' element={<Configure history={history} />} />
								<Route path='settings' element={<Settings history={history} />} />
								<Route path='finalize' element={<Finalize history={history} />} />
							</Routes>
						</div>
					</CSSTransition>
				</TransitionGroup>
				<Progress history={history} />
			</div>
		);
	}
}

Rename.propTypes = {
	actions: PropTypes.object.isRequired,
	location: PropTypes.object.isRequired,
	history: PropTypes.object.isRequired,
	store: PropTypes.object.isRequired,
};

const mapStateToProps = state => {
	return { store: { progress: state.rename.progress } };
};

const mapDispatchToProps = dispatch => {
	return {
		actions: {
			progress: bindActionCreators(progressActions, dispatch),
		},
	};
};

export default connect(mapStateToProps, mapDispatchToProps)(Rename);
