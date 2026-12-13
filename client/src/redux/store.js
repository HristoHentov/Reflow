//Redux modules
import { applyMiddleware, legacy_createStore as createStore } from 'redux';
import { thunk } from 'redux-thunk';
import promise from 'redux-promise-middleware';

import reducers from './reducers';

//Setup store and apply middleware (action logging in development only)
const middlewares = [thunk, promise];
if (import.meta.env.DEV) {
	const { createLogger } = await import('redux-logger');
	middlewares.unshift(createLogger({ collapsed: true }));
}

const store = createStore(reducers, applyMiddleware(...middlewares));

export default store;
