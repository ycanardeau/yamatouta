import { routeTree } from '@/routeTree.gen';
import { RouterProvider, createRouter } from '@tanstack/react-router';
import React from 'react';

// The stylesheets of inishienomanabi.net, copied to public/bootstrap.
for (const href of ['/bootstrap/bootstrap.min.css', '/bootstrap/style.css']) {
	const link = document.createElement('link');
	link.rel = 'stylesheet';
	link.href = href;
	document.head.appendChild(link);
}

const router = createRouter({
	routeTree,
	scrollRestoration: true,
});

// Register the router instance for type safety
declare module '@tanstack/react-router' {
	interface Register {
		router: typeof router;
	}
}

const App = (): React.ReactElement => <RouterProvider router={router} />;

export default App;
