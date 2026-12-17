import Layout from '@/bootstrap/Layout';
import NotFound from '@/bootstrap/pages/NotFound';
import { Outlet, createRootRoute } from '@tanstack/react-router';
import React from 'react';

const NotFoundComponent = (): React.ReactElement => {
	return (
		<Layout>
			<NotFound />
		</Layout>
	);
};

export const Route = createRootRoute({
	component: Outlet,
	notFoundComponent: NotFoundComponent,
});
