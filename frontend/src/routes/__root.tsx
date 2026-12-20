import Header from '@/Header';
import SideNav from '@/SideNav';
import { GlobalStyles } from '@/theme';
import { EuiPageTemplate } from '@elastic/eui';
import { Outlet, createRootRoute } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import React from 'react';

const RootComponent = (): React.ReactElement => {
	return (
		<>
			<GlobalStyles />

			<Header />

			<EuiPageTemplate
				panelled
				restrictWidth
				mainProps={{ className: 'yt-main' }}
			>
				<EuiPageTemplate.Sidebar sticky className="yt-sidebar">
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
