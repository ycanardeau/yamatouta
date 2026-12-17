import Header from '@/Header';
import SideNav from '@/SideNav';
import { EuiPageTemplate } from '@elastic/eui';
import { Outlet, createRootRoute } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import React from 'react';

const RootComponent = (): React.ReactElement => {
	return (
		<>
			<Header />

			<EuiPageTemplate panelled restrictWidth>
				<EuiPageTemplate.Sidebar sticky>
					<SideNav />
				</EuiPageTemplate.Sidebar>

				<Outlet />
			</EuiPageTemplate>

			<TanStackRouterDevtools />
		</>
	);
};

export const Route = createRootRoute({
	component: RootComponent,
});
