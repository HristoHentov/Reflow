//React modules
import React from 'react';
import { useLocation, useNavigate } from 'react-router';

// The screens were written against React Router 4's `history`/`location` props.
// This hook-backed wrapper keeps that small surface ({ push, location }) so the
// class components work unchanged on current React Router.
export const withRouter = Component => {
	const WithRouter = props => {
		const location = useLocation();
		const navigate = useNavigate();
		const history = React.useMemo(() => ({ push: path => navigate(path), location }), [navigate, location]);
		return <Component {...props} history={history} location={location} />;
	};
	WithRouter.displayName = `withRouter(${Component.displayName || Component.name || 'Component'})`;
	return WithRouter;
};

// react-transition-group needs a DOM ref now that React 19 removed findDOMNode.
// Each animated page gets a stable ref, keyed by its route, for <CSSTransition nodeRef>.
export const createRefCache = () => {
	const refs = new Map();
	return key => {
		if (!refs.has(key)) refs.set(key, React.createRef());
		return refs.get(key);
	};
};
