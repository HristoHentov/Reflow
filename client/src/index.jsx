//React modules
import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Navigate, Route, Routes } from 'react-router';

//Redux modules
import { Provider } from 'react-redux';

//Redux store
import store from '@/redux/store';

//App
import App from '@/app.jsx';
import Stage from '@/lib/stage.jsx';

// HashRouter: the packaged app is loaded from a file:// URL, which has no server to resolve paths.
createRoot(document.getElementById('reflow')).render(
	<Provider store={store}>
		<HashRouter>
			<Stage>
				<Routes>
					<Route path='/app/*' element={<App />} />
					<Route path='*' element={<Navigate to='/app/rename/browse' replace />} />
				</Routes>
			</Stage>
		</HashRouter>
	</Provider>
);
