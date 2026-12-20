import { AuthProvider } from '@/AuthProvider';
import { axiosRetry } from '@/axiosRetry';
import config from '@/config';
import '@/i18n';
import { routeTree } from '@/routeTree.gen';
import { themeModifications } from '@/theme';
import { EuiProvider } from '@elastic/eui';
import createCache from '@emotion/cache';
import { RouterProvider, createRouter } from '@tanstack/react-router';
import axios from 'axios';
import React from 'react';

axios.defaults.baseURL = config.apiEndpoint;

axiosRetry(axios, { retries: 3 });

// See https://github.com/elastic/eui/issues/5436 and https://elastic.github.io/eui/#/utilities/provider.
const euiCache = createCache({
	key: 'eui',
	container: document.querySelector('meta[name="eui-style-insert"]') as Node,
});
euiCache.compat = true;

const router = createRouter({
	routeTree,
	defaultPreload: 'intent',
	scrollRestoration: true,
});

// Register the router instance for type safety
declare module '@tanstack/react-router' {
	interface Register {
		router: typeof router;
	}
}

const App = (): React.ReactElement => {
	return (
		<AuthProvider>
			<EuiProvider
				colorMode="dark"
				modify={themeModifications}
				cache={euiCache}
			>
				<RouterProvider router={router} />
			</EuiProvider>
		</AuthProvider>
	);
};

export default App;
