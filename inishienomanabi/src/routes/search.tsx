import { SearchRedirect } from '@/shared/redirects';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement | null => {
	return <SearchRedirect />;
};

export const Route = createFileRoute('/search')({
	component: RouteComponent,
});
